"use client";

import { PlusIcon, Trash2Icon } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { VEHICLE_TYPE_OPTIONS, type ResidentVehicleInput } from "@repo/schema";
import { FormInput, FormSelect } from "@/components/form";
import { InfoGrid } from "@/components/info";
import { StatusStateCard } from "@/components/status-state";
import { Button } from "@/components/ui/button";

export function ResidentVehicleFields() {
  const { control } = useFormContext<ResidentVehicleInput>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "vehicles",
  });

  const handleAddVehicle = () => {
    append({
      vehicleType: "FOUR_WHEELER",
      vehicleNumber: "",
      vehicleBrand: "",
      vehicleModel: "",
      vehicleColor: "",
      parkingSlot: "",
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Add resident vehicles and parking slot assignments (optional).
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleAddVehicle}
        >
          <PlusIcon className="size-3.5" />
          <span>Add vehicle</span>
        </Button>
      </div>

      {fields.length === 0 ? (
        <StatusStateCard
          title="No vehicles added"
          description="You can add vehicles now or skip and add them later."
        />
      ) : (
        <div className="flex flex-col gap-4">
          {fields.map((field, index) => (
            <div
              key={field.id}
              className="flex flex-col gap-4 rounded-xl border border-border p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">
                  Vehicle {index + 1}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Remove vehicle ${index + 1}`}
                  onClick={() => remove(index)}
                >
                  <Trash2Icon className="size-3.5 text-destructive" />
                </Button>
              </div>
              <InfoGrid columns={2}>
                <FormSelect
                  name={`vehicles.${index}.vehicleType`}
                  label="Vehicle type"
                  options={VEHICLE_TYPE_OPTIONS}
                  required
                />
                <FormInput
                  name={`vehicles.${index}.vehicleNumber`}
                  label="Registration number"
                  placeholder="e.g. KA 01 AB 1234"
                  required
                />
              </InfoGrid>
              <InfoGrid columns={3}>
                <FormInput
                  name={`vehicles.${index}.vehicleBrand`}
                  label="Brand"
                  placeholder="e.g. Honda"
                />
                <FormInput
                  name={`vehicles.${index}.vehicleModel`}
                  label="Model"
                  placeholder="e.g. City"
                />
                <FormInput
                  name={`vehicles.${index}.vehicleColor`}
                  label="Color"
                  placeholder="e.g. Silver"
                />
              </InfoGrid>
              <FormInput
                name={`vehicles.${index}.parkingSlot`}
                label="Parking slot"
                placeholder="e.g. B2-14"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
