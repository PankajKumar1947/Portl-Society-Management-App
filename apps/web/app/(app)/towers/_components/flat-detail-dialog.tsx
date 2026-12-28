"use client";

import { PencilIcon } from "lucide-react";
import {
  FLAT_STATUS_OPTIONS,
  type Flat,
  type FlatStatus,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { InfoField, InfoGrid } from "@/components/info";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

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

export function FlatDetailDialog({
  flat,
  towerName,
  open,
  onOpenChange,
  canUpdate = false,
  onEdit,
}: {
  flat: Flat | null;
  towerName?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  canUpdate?: boolean;
  onEdit?: (flat: Flat) => void;
}) {
  const statusLabel = flat
    ? (FLAT_STATUS_OPTIONS.find((opt) => opt.value === flat.status)?.label ??
      flat.status)
    : "";

  return (
    <BaseModal
      open={open && flat !== null}
      onOpenChange={onOpenChange}
      size="md"
      title={flat ? formatFlatTitle(flat.flatNumber) : "Flat Details"}
      description={towerName ? `${towerName} · Unit specifications` : "Unit specifications"}
      footer={
        flat ? (
          <>
            {canUpdate && onEdit ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  onOpenChange(false);
                  onEdit(flat);
                }}
              >
                <PencilIcon className="size-3.5" />
                <span>Edit</span>
              </Button>
            ) : null}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>
          </>
        ) : null
      }
    >
      {flat ? (
        <InfoGrid columns={2}>
          <InfoField
            variant="card"
            label="Tower"
            value={towerName}
            emptyFallback="—"
          />
          <InfoField
            variant="card"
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
            label="Status"
            value={
              <Badge variant={getStatusBadgeVariant(flat.status)}>
                {statusLabel}
              </Badge>
            }
          />
          <InfoField
            variant="card"
            label="Bedrooms"
            value={String(flat.numberOfRooms ?? 0)}
          />
          <InfoField
            variant="card"
            label="Bathrooms"
            value={String(flat.numberOfBathrooms ?? 0)}
          />
          <InfoField
            variant="card"
            label="Kitchens"
            value={String(flat.kitchen ?? 0)}
          />
          <InfoField
            variant="card"
            label="Balconies"
            value={String(flat.balcony ?? 0)}
          />
          <InfoField
            variant="card"
            label="Living / hall rooms"
            value={String(flat.hallRoom ?? 0)}
          />
        </InfoGrid>
      ) : null}
    </BaseModal>
  );
}
