"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CarIcon, PencilIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  useAddVehicle,
  useDeleteVehicle,
  useGetMyVehicles,
  useUpdateVehicle,
} from "@repo/operations";
import {
  VEHICLE_TYPE_OPTIONS,
  vehicleSchema,
  type Vehicle,
  type VehicleInput,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { ConfirmModal } from "@/components/confirm-modal";
import { FormInput, FormSelect } from "@/components/form";
import { InfoGrid, InfoSection } from "@/components/info";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const VEHICLE_TYPE_LABELS: Record<string, string> = Object.fromEntries(
  VEHICLE_TYPE_OPTIONS.map((opt) => [opt.value, opt.label]),
);

function getVehicleDefaults(vehicle?: Vehicle | null): VehicleInput {
  return {
    vehicleType: vehicle?.vehicleType ?? "FOUR_WHEELER",
    vehicleNumber: vehicle?.vehicleNumber ?? "",
    vehicleBrand: vehicle?.vehicleBrand ?? "",
    vehicleModel: vehicle?.vehicleModel ?? "",
    vehicleColor: vehicle?.vehicleColor ?? "",
    parkingSlot: vehicle?.parkingSlot ?? "",
  };
}

function MyVehicleDialog({
  open,
  onOpenChange,
  vehicle,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vehicle: Vehicle | null;
}) {
  const isEdit = Boolean(vehicle);
  const { mutate: addVehicle, isPending: isAdding } = useAddVehicle();
  const { mutate: updateVehicle, isPending: isUpdating } = useUpdateVehicle();
  const isPending = isAdding || isUpdating;

  const methods = useForm<VehicleInput>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: getVehicleDefaults(vehicle),
  });

  useEffect(() => {
    if (open) {
      methods.reset(getVehicleDefaults(vehicle));
    }
  }, [open, vehicle, methods]);

  const onSubmit = (data: VehicleInput) => {
    if (vehicle) {
      updateVehicle(
        { vehicleId: vehicle.vehicleId, data },
        {
          onSuccess: () => {
            toast.success("Vehicle updated.");
            onOpenChange(false);
          },
        },
      );
      return;
    }

    addVehicle(data, {
      onSuccess: () => {
        toast.success("Vehicle added.");
        onOpenChange(false);
      },
    });
  };

  return (
    <BaseModal
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? "Edit Vehicle" : "Add Vehicle"}
      description={
        isEdit
          ? "Update vehicle registration and parking slot details."
          : "Register a new vehicle for your flat."
      }
      size="md"
    >
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
          noValidate
        >
          <InfoGrid columns={2}>
            <FormSelect
              name="vehicleType"
              label="Vehicle type"
              options={VEHICLE_TYPE_OPTIONS}
              required
            />
            <FormInput
              name="vehicleNumber"
              label="Registration number"
              placeholder="e.g. KA 01 AB 1234"
              required
            />
          </InfoGrid>
          <InfoGrid columns={3}>
            <FormInput
              name="vehicleBrand"
              label="Brand"
              placeholder="e.g. Honda"
            />
            <FormInput
              name="vehicleModel"
              label="Model"
              placeholder="e.g. City"
            />
            <FormInput
              name="vehicleColor"
              label="Color"
              placeholder="e.g. Silver"
            />
          </InfoGrid>
          <FormInput
            name="parkingSlot"
            label="Parking slot"
            placeholder="e.g. P1-101"
          />

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending
                ? isEdit
                  ? "Saving..."
                  : "Adding..."
                : isEdit
                  ? "Save changes"
                  : "Add vehicle"}
            </Button>
          </div>
        </form>
      </FormProvider>
    </BaseModal>
  );
}

export function ProfileVehiclesSection() {
  const { data: vehicles = [], isLoading } = useGetMyVehicles();
  const { mutate: deleteVehicle, isPending: isDeleting } = useDeleteVehicle();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(
    null,
  );
  const [deletingVehicle, setDeletingVehicle] = useState<Vehicle | null>(
    null,
  );

  const handleOpenAdd = () => {
    setEditingVehicle(null);
    setDialogOpen(true);
  };

  const handleOpenEdit = (vehicle: Vehicle) => {
    setEditingVehicle(vehicle);
    setDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!deletingVehicle) return;
    deleteVehicle(deletingVehicle.vehicleId, {
      onSuccess: () => {
        toast.success("Vehicle removed.");
        setDeletingVehicle(null);
      },
    });
  };

  return (
    <>
      <InfoSection
        icon={<CarIcon />}
        title="My Vehicles"
        description="Manage vehicles and parking slots registered to your flat."
        actions={
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleOpenAdd}
          >
            <PlusIcon className="size-4" />
            <span>Add vehicle</span>
          </Button>
        }
      >
        {isLoading ? (
          <p className="text-sm text-muted-foreground">Loading vehicles...</p>
        ) : vehicles.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No vehicles registered yet.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {vehicles.map((vehicle) => {
              const details = [
                vehicle.vehicleBrand,
                vehicle.vehicleModel,
                vehicle.vehicleColor,
              ]
                .filter(Boolean)
                .join(" · ");

              return (
                <div
                  key={vehicle.vehicleId}
                  className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm"
                >
                  <div className="flex flex-col gap-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-medium text-foreground">
                        {vehicle.vehicleNumber}
                      </span>
                      <Badge variant="outline">
                        {VEHICLE_TYPE_LABELS[vehicle.vehicleType] ??
                          vehicle.vehicleType}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      {details ? <span>{details}</span> : null}
                      {vehicle.parkingSlot ? (
                        <span>Slot: {vehicle.parkingSlot}</span>
                      ) : null}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => handleOpenEdit(vehicle)}
                      aria-label={`Edit ${vehicle.vehicleNumber}`}
                    >
                      <PencilIcon className="size-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => setDeletingVehicle(vehicle)}
                      aria-label={`Remove ${vehicle.vehicleNumber}`}
                    >
                      <Trash2Icon className="size-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </InfoSection>

      <MyVehicleDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        vehicle={editingVehicle}
      />

      <ConfirmModal
        open={Boolean(deletingVehicle)}
        onOpenChange={(open) => {
          if (!open) setDeletingVehicle(null);
        }}
        title="Remove vehicle"
        description={
          deletingVehicle
            ? `Remove vehicle ${deletingVehicle.vehicleNumber}?`
            : ""
        }
        confirmLabel="Remove"
        variant="destructive"
        isPending={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}
