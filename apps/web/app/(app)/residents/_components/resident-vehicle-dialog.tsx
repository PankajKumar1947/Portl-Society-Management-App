"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import { useUpdateResident } from "@repo/operations";
import {
  VEHICLE_TYPE_OPTIONS,
  vehicleSchema,
  type ResidentData,
  type VehicleInput,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { FormInput, FormSelect } from "@/components/form";
import { InfoGrid } from "@/components/info";
import { Button } from "@/components/ui/button";

function getVehicleDefaults(vehicle?: VehicleInput | null): VehicleInput {
  return {
    vehicleType: vehicle?.vehicleType ?? "FOUR_WHEELER",
    vehicleNumber: vehicle?.vehicleNumber ?? "",
    vehicleBrand: vehicle?.vehicleBrand ?? "",
    vehicleModel: vehicle?.vehicleModel ?? "",
    vehicleColor: vehicle?.vehicleColor ?? "",
    parkingSlot: vehicle?.parkingSlot ?? "",
  };
}

export function ResidentVehicleDialog({
  open,
  onOpenChange,
  resident,
  vehicleIndex,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  resident: ResidentData;
  vehicleIndex: number | null;
}) {
  const isEdit = vehicleIndex !== null;
  const existingVehicle =
    isEdit && resident.vehicles ? resident.vehicles[vehicleIndex] : null;
  const { mutate: updateResident, isPending } = useUpdateResident(
    resident.residentId,
  );

  const methods = useForm<VehicleInput>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: getVehicleDefaults(existingVehicle),
  });

  useEffect(() => {
    if (open) {
      methods.reset(getVehicleDefaults(existingVehicle));
    }
  }, [open, existingVehicle, methods]);

  const onSubmit = (data: VehicleInput) => {
    const currentVehicles = resident.vehicles ?? [];
    const nextVehicles = isEdit
      ? currentVehicles.map((item, idx) =>
          idx === vehicleIndex ? data : item,
        )
      : [...currentVehicles, data];

    updateResident(
      { vehicles: nextVehicles },
      {
        onSuccess: () => {
          toast.success(isEdit ? "Vehicle updated." : "Vehicle added.");
          onOpenChange(false);
        },
      },
    );
  };

  return (
    <BaseModal
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? "Edit Vehicle" : "Add Vehicle"}
      description={
        isEdit
          ? "Update vehicle registration and parking slot details."
          : "Register a new vehicle for this resident."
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
            placeholder="e.g. B2-14"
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
