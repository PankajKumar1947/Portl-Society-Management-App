"use client";

import { useState } from "react";
import {
  ArrowRightIcon,
  BathIcon,
  BedDoubleIcon,
  DoorOpenIcon,
  HomeIcon,
  LayersIcon,
  PencilIcon,
  PlusIcon,
  SearchIcon,
  Trash2Icon,
  UtensilsIcon,
} from "lucide-react";
import { toast } from "sonner";
import {
  useDeleteFlat,
  useGetFlats,
  useGetTowerDetails,
} from "@repo/operations";
import {
  AclResource,
  FLAT_STATUS_OPTIONS,
  type Flat,
  type FlatStatus,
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
import { FlatDetailDialog } from "./flat-detail-dialog";
import { FlatFormDialog } from "./flat-form-dialog";
import { TowerFormDialog } from "./tower-form-dialog";

function getStatusBadgeVariant(
  status: FlatStatus,
): "default" | "secondary" | "outline" {
  if (status === "OCCUPIED") return "default";
  if (status === "VACANT") return "secondary";
  return "outline";
}

function formatFlatTitle(flatNumber: string): string {
  return flatNumber.toLowerCase().startsWith("flat")
    ? flatNumber
    : `Flat ${flatNumber}`;
}

export function TowerDetail({ towerId }: { towerId: string }) {
  const { can } = useAppAccessControl();
  const {
    data: tower,
    isLoading: isTowerLoading,
    error: towerError,
    refetch: refetchTower,
  } = useGetTowerDetails(towerId, { enabled: Boolean(towerId) });
  const {
    data: flats,
    isLoading: isFlatsLoading,
    error: flatsError,
    refetch: refetchFlats,
  } = useGetFlats(towerId, { enabled: Boolean(towerId) });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [towerDialogOpen, setTowerDialogOpen] = useState(false);
  const [flatDialogOpen, setFlatDialogOpen] = useState(false);
  const [viewingFlat, setViewingFlat] = useState<Flat | null>(null);
  const [editingFlat, setEditingFlat] = useState<Flat | null>(null);
  const [deletingFlat, setDeletingFlat] = useState<Flat | null>(null);

  const { mutate: deleteFlat, isPending: isDeletingFlat } = useDeleteFlat(
    deletingFlat?.flatId ?? "",
    towerId,
  );

  if ((isTowerLoading || isFlatsLoading) && !tower) {
    return (
      <PageShell
        title="Tower Details"
        description="Inspect tower information and manage flat units."
      >
        <PageLoadingSkeleton />
      </PageShell>
    );
  }

  if (towerError || flatsError || !tower) {
    return (
      <PageShell
        title="Tower Details"
        description="Inspect tower information and manage flat units."
      >
        <StatusStateCard
          title="Unable to load tower"
          description="We could not fetch this tower and its flats right now."
          actionLabel="Retry"
          onAction={() => {
            void Promise.all([refetchTower(), refetchFlats()]);
          }}
        />
      </PageShell>
    );
  }

  const canUpdateTower = can(AclResource.TOWERS, "update");
  const canCreateFlat = can(AclResource.FLATS, "create");
  const canUpdateFlat = can(AclResource.FLATS, "update");
  const canDeleteFlat = can(AclResource.FLATS, "delete");

  const query = search.trim().toLowerCase();
  const filteredFlats = (flats ?? []).filter((flat) => {
    const matchesStatus =
      statusFilter === "ALL" || flat.status === statusFilter;
    const matchesQuery =
      !query ||
      flat.flatNumber.toLowerCase().includes(query) ||
      (flat.floorNumber !== undefined &&
        String(flat.floorNumber).includes(query));
    return matchesStatus && matchesQuery;
  });

  const handleConfirmDeleteFlat = () => {
    if (!deletingFlat) return;
    deleteFlat(undefined, {
      onSuccess: () => {
        toast.success(`${formatFlatTitle(deletingFlat.flatNumber)} deleted.`);
        setDeletingFlat(null);
      },
    });
  };

  const occupiedCount = (flats ?? []).filter(
    (flat) => flat.status === "OCCUPIED",
  ).length;

  const headerActions = (
    <div className="flex flex-wrap items-center gap-2">
      {canUpdateTower ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setTowerDialogOpen(true)}
        >
          <PencilIcon className="size-3.5" />
          <span>Edit tower</span>
        </Button>
      ) : null}
      {canCreateFlat ? (
        <Button
          type="button"
          size="sm"
          onClick={() => {
            setEditingFlat(null);
            setFlatDialogOpen(true);
          }}
        >
          <PlusIcon className="size-4" />
          <span>Add flat</span>
        </Button>
      ) : null}
    </div>
  );

  const towerMeta = [
    tower.location ? `Location: ${tower.location}` : null,
    tower.appNumber ? `Reg: ${tower.appNumber}` : null,
    tower.totalFloors !== undefined ? `${tower.totalFloors} floors` : null,
    `${flats?.length ?? 0} flat${(flats?.length ?? 0) === 1 ? "" : "s"} (${occupiedCount} occupied)`,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <PageShell
      title={tower.towerName}
      description={towerMeta}
      action={headerActions}
    >
      <div className="flex flex-col gap-6">

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:max-w-xs">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search flats..."
              className="pl-9"
            />
          </div>
          <Select
            value={statusFilter}
            onValueChange={(value) => {
              if (value !== null) setStatusFilter(value);
            }}
          >
            <SelectTrigger className="w-full sm:w-44">
              <SelectValue>
                {statusFilter === "ALL"
                  ? "All statuses"
                  : (FLAT_STATUS_OPTIONS.find(
                      (opt) => opt.value === statusFilter,
                    )?.label ?? statusFilter)}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All statuses</SelectItem>
              {FLAT_STATUS_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {filteredFlats.length === 0 ? (
          <StatusStateCard
            title={
              query || statusFilter !== "ALL"
                ? "No matching flats"
                : "No flats yet"
            }
            description={
              query || statusFilter !== "ALL"
                ? "Try adjusting your search or status filter."
                : "Add the first flat unit to this tower."
            }
            actionLabel={
              !query && statusFilter === "ALL" && canCreateFlat
                ? "Add flat"
                : undefined
            }
            onAction={
              !query && statusFilter === "ALL" && canCreateFlat
                ? () => {
                    setEditingFlat(null);
                    setFlatDialogOpen(true);
                  }
                : undefined
            }
          />
        ) : (
          <InfoGrid columns={3}>
            {filteredFlats.map((flat) => {
              const statusLabel =
                FLAT_STATUS_OPTIONS.find((opt) => opt.value === flat.status)
                  ?.label ?? flat.status;
              const flatTitle = formatFlatTitle(flat.flatNumber);

              return (
                <InfoSection
                  key={flat.flatId}
                  title={flatTitle}
                  icon={<HomeIcon className="size-4" />}
                  actions={
                    <div className="flex items-center gap-1">
                      <Badge variant={getStatusBadgeVariant(flat.status)}>
                        {statusLabel}
                      </Badge>
                      {canUpdateFlat ? (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`Edit ${flatTitle}`}
                          onClick={() => {
                            setEditingFlat(flat);
                            setFlatDialogOpen(true);
                          }}
                        >
                          <PencilIcon className="size-3.5" />
                        </Button>
                      ) : null}
                      {canDeleteFlat ? (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`Delete ${flatTitle}`}
                          onClick={() => setDeletingFlat(flat)}
                        >
                          <Trash2Icon className="size-3.5 text-destructive" />
                        </Button>
                      ) : null}
                    </div>
                  }
                  footer={
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setViewingFlat(flat)}
                    >
                      <span>View details</span>
                      <ArrowRightIcon className="size-3.5" />
                    </Button>
                  }
                >
                  <InfoGrid columns={2} gap="sm">
                    <InfoField
                      variant="pill"
                      icon={<LayersIcon className="size-3.5" />}
                      label="Floor"
                      value={
                        flat.floorNumber !== undefined
                          ? String(flat.floorNumber)
                          : "Not set"
                      }
                    />
                    <InfoField
                      variant="pill"
                      icon={<BedDoubleIcon className="size-3.5" />}
                      label="Rooms"
                      value={String(flat.numberOfRooms ?? 0)}
                    />
                    <InfoField
                      variant="pill"
                      icon={<BathIcon className="size-3.5" />}
                      label="Baths"
                      value={String(flat.numberOfBathrooms ?? 0)}
                    />
                    <InfoField
                      variant="pill"
                      icon={<UtensilsIcon className="size-3.5" />}
                      label="Kitchen"
                      value={String(flat.kitchen ?? 0)}
                    />
                    <InfoField
                      variant="pill"
                      icon={<DoorOpenIcon className="size-3.5" />}
                      label="Balcony"
                      value={String(flat.balcony ?? 0)}
                    />
                  </InfoGrid>
                </InfoSection>
              );
            })}
          </InfoGrid>
        )}
      </div>

      <TowerFormDialog
        open={towerDialogOpen}
        onOpenChange={setTowerDialogOpen}
        tower={tower}
      />

      <FlatDetailDialog
        flat={viewingFlat}
        towerName={tower.towerName}
        open={viewingFlat !== null}
        onOpenChange={(open) => {
          if (!open) setViewingFlat(null);
        }}
        canUpdate={canUpdateFlat}
        onEdit={(flat) => {
          setEditingFlat(flat);
          setFlatDialogOpen(true);
        }}
      />

      <FlatFormDialog
        open={flatDialogOpen}
        onOpenChange={setFlatDialogOpen}
        towerId={towerId}
        flat={editingFlat}
      />

      <ConfirmModal
        open={deletingFlat !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingFlat(null);
        }}
        title="Delete flat"
        description={`Are you sure you want to delete ${deletingFlat ? formatFlatTitle(deletingFlat.flatNumber) : "this flat"}? This action cannot be undone.`}
        confirmLabel={isDeletingFlat ? "Deleting..." : "Delete"}
        isPending={isDeletingFlat}
        onConfirm={handleConfirmDeleteFlat}
      />
    </PageShell>
  );
}
