"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BuildingIcon,
  CalendarIcon,
  CarIcon,
  FileTextIcon,
  HomeIcon,
  MailIcon,
  PencilIcon,
  PhoneIcon,
  PlusIcon,
  ShieldCheckIcon,
  Trash2Icon,
  UserIcon,
} from "lucide-react";
import { toast } from "sonner";
import {
  useDeleteResident,
  useGetResidentDetail,
  useUpdateResident,
} from "@repo/operations";
import {
  AclResource,
  DOC_TYPE_OPTIONS,
  OWNERSHIP_OPTIONS,
  RESIDENT_TYPE_OPTIONS,
} from "@repo/schema";
import { ConfirmModal } from "@/components/confirm-modal";
import { DataTable } from "@/components/data-table/data-table";
import { InfoField, InfoGrid, InfoSection } from "@/components/info";
import { PageShell } from "@/components/page-shell";
import { PageLoadingSkeleton, StatusStateCard } from "@/components/status-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppAccessControl } from "@/hooks/use-app-access-control";
import { useDataTable } from "@/hooks/use-data-table";
import {
  ResidentSectionDialog,
  type ResidentEditSection,
} from "./resident-section-dialog";
import { ResidentVehicleDialog } from "./resident-vehicle-dialog";
import { getResidentVehiclesColumns } from "./resident-vehicles-columns";

export function ResidentDetail({ residentId }: { residentId: string }) {
  const router = useRouter();
  const { can } = useAppAccessControl();
  const {
    data: resident,
    isLoading,
    error,
    refetch,
  } = useGetResidentDetail(residentId, { enabled: Boolean(residentId) });
  const { mutate: deleteResident, isPending: isDeleting } =
    useDeleteResident(residentId);
  const { mutate: updateResident, isPending: isUpdatingVehicle } =
    useUpdateResident(residentId);

  const [editingSection, setEditingSection] =
    useState<ResidentEditSection | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [vehicleDialogOpen, setVehicleDialogOpen] = useState(false);
  const [editingVehicleIndex, setEditingVehicleIndex] = useState<number | null>(
    null,
  );
  const [deletingVehicleIndex, setDeletingVehicleIndex] = useState<
    number | null
  >(null);

  const canUpdate = can(AclResource.RESIDENTS, "update");
  const canDelete = can(AclResource.RESIDENTS, "delete");

  const vehicleColumns = useMemo(
    () =>
      getResidentVehiclesColumns({
        canUpdate,
        onEdit: (index) => {
          setEditingVehicleIndex(index);
          setVehicleDialogOpen(true);
        },
        onDelete: (index) => {
          setDeletingVehicleIndex(index);
        },
      }),
    [canUpdate],
  );

  const { table: vehiclesTable } = useDataTable({
    data: resident?.vehicles ?? [],
    columns: vehicleColumns,
    getRowId: (row, index) => `${row.vehicleNumber}-${index}`,
    isFetching: isLoading,
    initialState: {
      pagination: { pageIndex: 0, pageSize: 5 },
    },
  });

  if (isLoading && !resident) {
    return <PageLoadingSkeleton />;
  }

  if (error || !resident) {
    return (
      <StatusStateCard
        title="Unable to load resident"
        description="We could not fetch this resident's profile right now."
        actionLabel="Retry"
        onAction={() => {
          void refetch();
        }}
      />
    );
  }

  const fullName =
    `${resident.userDetails?.firstName ?? ""} ${resident.userDetails?.lastName ?? ""}`.trim() ||
    "Resident";
  const typeLabel =
    RESIDENT_TYPE_OPTIONS.find((opt) => opt.value === resident.residentType)
      ?.label ?? resident.residentType;
  const ownershipLabel =
    OWNERSHIP_OPTIONS.find((opt) => opt.value === resident.ownershipStatus)
      ?.label ?? resident.ownershipStatus;
  const docLabel =
    DOC_TYPE_OPTIONS.find((opt) => opt.value === resident.docType)?.label ??
    resident.docType;

  const handleConfirmDelete = () => {
    deleteResident(undefined, {
      onSuccess: () => {
        toast.success(`${fullName} removed.`);
        setDeleteOpen(false);
        router.replace("/residents");
      },
    });
  };

  const handleConfirmDeleteVehicle = () => {
    if (!resident || deletingVehicleIndex === null) return;
    const nextVehicles = (resident.vehicles ?? []).filter(
      (_, idx) => idx !== deletingVehicleIndex,
    );
    updateResident(
      { vehicles: nextVehicles },
      {
        onSuccess: () => {
          toast.success("Vehicle removed.");
          setDeletingVehicleIndex(null);
        },
      },
    );
  };

  const headerActions =
    canUpdate || canDelete ? (
      <div className="flex flex-wrap items-center gap-2">
        {canUpdate ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setEditingSection("details")}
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
    ) : undefined;

  return (
    <PageShell
      title="Resident Profile"
      description="View contact details, flat allotment, and registered vehicles."
      action={headerActions}
      variant="plain"
    >
      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-accent text-ink">
                <UserIcon className="size-7" />
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <CardTitle className="text-xl">{fullName}</CardTitle>
                  <Badge variant="secondary">{typeLabel}</Badge>
                  {resident.isPrimary ? (
                    <Badge variant="default">Primary Contact</Badge>
                  ) : null}
                </div>
                <p className="text-sm text-muted-foreground">
                  {resident.flat?.flatNumber
                    ? `Flat ${resident.flat.flatNumber}${resident.tower?.towerName ? ` · ${resident.tower.towerName}` : ""}`
                    : resident.tower?.towerName ?? "No flat assigned"}
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
          <InfoGrid columns={3}>
            <InfoField
              variant="stacked"
              icon={<PhoneIcon className="size-4" />}
              label="Mobile phone"
              value={resident.userDetails?.phoneNumber}
              emptyFallback="Not set"
            />
            <InfoField
              variant="stacked"
              icon={<MailIcon className="size-4" />}
              label="Email address"
              value={resident.userDetails?.email}
              emptyFallback="Not set"
            />
            <InfoField
              variant="stacked"
              icon={<BuildingIcon className="size-4" />}
              label="Tower"
              value={resident.tower?.towerName}
              emptyFallback="N/A"
            />
            <InfoField
              variant="stacked"
              icon={<HomeIcon className="size-4" />}
              label="Flat"
              value={resident.flat?.flatNumber}
              emptyFallback="N/A"
            />
            <InfoField
              variant="stacked"
              icon={<CalendarIcon className="size-4" />}
              label="Move-in date"
              value={resident.moveInDate}
            />
            <InfoField
              variant="stacked"
              icon={<ShieldCheckIcon className="size-4" />}
              label="Ownership"
              value={ownershipLabel}
            />
            {resident.docType !== "NONE" ? (
              <InfoField
                variant="stacked"
                icon={<FileTextIcon className="size-4" />}
                label={docLabel}
                value={resident.documentNumber}
                emptyFallback="Not provided"
              />
            ) : null}
          </InfoGrid>
        </CardContent>
      </Card>

      <InfoSection
        title="Vehicles"
        description="Registered vehicles and parking slots."
        icon={<CarIcon className="size-4" />}
        actions={
          canUpdate ? (
            <Button
              type="button"
              size="sm"
              onClick={() => {
                setEditingVehicleIndex(null);
                setVehicleDialogOpen(true);
              }}
            >
              <PlusIcon className="size-3.5" />
              <span>Add vehicle</span>
            </Button>
          ) : null
        }
      >
        {resident.vehicles && resident.vehicles.length > 0 ? (
          <DataTable table={vehiclesTable} aria-label="Registered vehicles" />
        ) : (
          <p className="text-sm text-muted-foreground">
            No vehicles registered for this resident.
          </p>
        )}
      </InfoSection>

      {canUpdate ? (
        <>
          <ResidentSectionDialog
            resident={resident}
            section={editingSection}
            onOpenChange={(open) => {
              if (!open) setEditingSection(null);
            }}
          />
          <ResidentVehicleDialog
            open={vehicleDialogOpen}
            onOpenChange={setVehicleDialogOpen}
            resident={resident}
            vehicleIndex={editingVehicleIndex}
          />
        </>
      ) : null}

      <ConfirmModal
        open={deletingVehicleIndex !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingVehicleIndex(null);
        }}
        title="Remove vehicle"
        description="Are you sure you want to remove this vehicle from the resident's profile?"
        confirmLabel={isUpdatingVehicle ? "Removing..." : "Remove"}
        isPending={isUpdatingVehicle}
        onConfirm={handleConfirmDeleteVehicle}
      />

      <ConfirmModal
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Remove resident"
        description={`Are you sure you want to remove ${fullName}?`}
        confirmLabel={isDeleting ? "Removing..." : "Remove"}
        isPending={isDeleting}
        onConfirm={handleConfirmDelete}
      />
      </div>
    </PageShell>
  );
}
