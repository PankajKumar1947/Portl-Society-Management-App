"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  BuildingIcon,
  HashIcon,
  LayersIcon,
  MapPinIcon,
  PencilIcon,
  PlusIcon,
  SearchIcon,
  Trash2Icon,
} from "lucide-react";
import { toast } from "sonner";
import { useDeleteTower, useGetTowers } from "@repo/operations";
import { AclResource, type Tower } from "@repo/schema";
import { ConfirmModal } from "@/components/confirm-modal";
import { InfoField, InfoGrid, InfoSection } from "@/components/info";
import { PageShell } from "@/components/page-shell";
import { PageLoadingSkeleton, StatusStateCard } from "@/components/status-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppAccessControl } from "@/hooks/use-app-access-control";
import { TowerFormDialog } from "./tower-form-dialog";

export function TowersList() {
  const { can } = useAppAccessControl();
  const { data: towers, isLoading, error, refetch } = useGetTowers();

  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingTower, setEditingTower] = useState<Tower | null>(null);
  const [deletingTower, setDeletingTower] = useState<Tower | null>(null);

  const { mutate: deleteTower, isPending: isDeleting } = useDeleteTower(
    deletingTower?.towerId ?? "",
  );

  const canCreate = can(AclResource.TOWERS, "create");
  const canUpdate = can(AclResource.TOWERS, "update");
  const canDelete = can(AclResource.TOWERS, "delete");

  const query = search.trim().toLowerCase();
  const filteredTowers = (towers ?? []).filter((tower) => {
    if (!query) return true;
    return (
      tower.towerName.toLowerCase().includes(query) ||
      (tower.location ?? "").toLowerCase().includes(query) ||
      (tower.appNumber ?? "").toLowerCase().includes(query)
    );
  });

  const handleOpenCreate = () => {
    setEditingTower(null);
    setFormOpen(true);
  };

  const handleOpenEdit = (tower: Tower) => {
    setEditingTower(tower);
    setFormOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!deletingTower) return;
    deleteTower(undefined, {
      onSuccess: () => {
        toast.success(`"${deletingTower.towerName}" deleted.`);
        setDeletingTower(null);
      },
    });
  };

  const addTowerAction = canCreate ? (
    <Button type="button" onClick={handleOpenCreate}>
      <PlusIcon className="size-4" />
      <span>Add tower</span>
    </Button>
  ) : null;

  if (isLoading && !towers) {
    return (
      <PageShell
        title="Towers & Apartments"
        description="Manage residential blocks, floors, and flat units."
        action={addTowerAction}
      >
        <PageLoadingSkeleton />
      </PageShell>
    );
  }

  if (error) {
    return (
      <PageShell
        title="Towers & Apartments"
        description="Manage residential blocks, floors, and flat units."
        action={addTowerAction}
      >
        <StatusStateCard
          title="Unable to load towers"
          description="We could not fetch your society towers right now. Please try again."
          actionLabel="Retry"
          onAction={() => {
            void refetch();
          }}
        />
      </PageShell>
    );
  }

  return (
    <PageShell
      title="Towers & Apartments"
      description="Manage residential blocks, floors, and flat units."
      action={addTowerAction}
    >
      <div className="flex flex-col gap-6">
        <div className="relative w-full sm:max-w-xs">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search towers..."
            className="pl-9"
          />
        </div>

      {filteredTowers.length === 0 ? (
        <StatusStateCard
          title={query ? "No matching towers" : "No towers yet"}
          description={
            query
              ? "Try adjusting your search query."
              : "Add your first tower or apartment block to start organizing flats."
          }
          actionLabel={!query && canCreate ? "Add tower" : undefined}
          onAction={!query && canCreate ? handleOpenCreate : undefined}
        />
      ) : (
        <InfoGrid columns={3}>
          {filteredTowers.map((tower) => (
            <InfoSection
              key={tower.towerId}
              title={tower.towerName}
              description={tower.location || "No location specified"}
              icon={<BuildingIcon className="size-4" />}
              actions={
                canUpdate || canDelete ? (
                  <div className="flex items-center gap-1">
                    {canUpdate ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Edit ${tower.towerName}`}
                        onClick={() => handleOpenEdit(tower)}
                      >
                        <PencilIcon className="size-3.5" />
                      </Button>
                    ) : null}
                    {canDelete ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Delete ${tower.towerName}`}
                        onClick={() => setDeletingTower(tower)}
                      >
                        <Trash2Icon className="size-3.5 text-destructive" />
                      </Button>
                    ) : null}
                  </div>
                ) : null
              }
              footer={
                <Button
                  variant="outline"
                  size="sm"
                  nativeButton={false}
                  render={<Link href={`/towers/${tower.towerId}`} />}
                >
                  <span>View flats</span>
                  <ArrowRightIcon className="size-3.5" />
                </Button>
              }
            >
              <InfoField
                icon={<MapPinIcon className="size-4" />}
                label="Location"
                value={tower.location}
                emptyFallback="Not set"
              />
              <InfoField
                icon={<HashIcon className="size-4" />}
                label="Reg. number"
                value={tower.appNumber}
                emptyFallback="Not set"
              />
              <InfoField
                icon={<LayersIcon className="size-4" />}
                label="Total floors"
                value={
                  tower.totalFloors !== undefined
                    ? String(tower.totalFloors)
                    : undefined
                }
                emptyFallback="Not set"
              />
            </InfoSection>
          ))}
        </InfoGrid>
      )}

      <TowerFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        tower={editingTower}
      />

      <ConfirmModal
        open={deletingTower !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingTower(null);
        }}
        title="Delete tower"
        description={`Are you sure you want to delete "${deletingTower?.towerName ?? ""}"? This action cannot be undone.`}
        confirmLabel={isDeleting ? "Deleting..." : "Delete"}
        isPending={isDeleting}
        onConfirm={handleConfirmDelete}
      />
      </div>
    </PageShell>
  );
}
