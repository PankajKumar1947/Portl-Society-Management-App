"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";
import { useCreateFlat, useUpdateFlat } from "@repo/operations";
import {
  createFlatSchema,
  FLAT_STATUS_OPTIONS,
  type CreateFlatBody,
  type Flat,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { FormInput, FormSelect } from "@/components/form";
import { InfoGrid } from "@/components/info";
import { Button } from "@/components/ui/button";

function getFlatDefaults(
  flat: Flat | null | undefined,
  towerId: string,
): CreateFlatBody {
  return {
    towerId: flat?.towerId ?? towerId,
    flatNumber: flat?.flatNumber ?? "",
    floorNumber: flat?.floorNumber ?? undefined,
    numberOfRooms: flat?.numberOfRooms ?? undefined,
    numberOfBathrooms: flat?.numberOfBathrooms ?? undefined,
    kitchen: flat?.kitchen ?? undefined,
    balcony: flat?.balcony ?? undefined,
    hallRoom: flat?.hallRoom ?? undefined,
    status: flat?.status ?? "VACANT",
  };
}

export function FlatFormDialog({
  open,
  onOpenChange,
  towerId,
  flat,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  towerId: string;
  flat?: Flat | null;
}) {
  const isEdit = Boolean(flat);
  const { mutate: createFlat, isPending: isCreating } = useCreateFlat();
  const { mutate: updateFlat, isPending: isUpdating } = useUpdateFlat(
    flat?.flatId ?? "",
  );
  const isPending = isCreating || isUpdating;

  const methods = useForm<CreateFlatBody>({
    resolver: zodResolver(createFlatSchema) as Resolver<CreateFlatBody>,
    defaultValues: getFlatDefaults(flat, towerId),
  });

  useEffect(() => {
    if (open) {
      methods.reset(getFlatDefaults(flat, towerId));
    }
  }, [open, flat, towerId, methods]);

  const onSubmit = (data: CreateFlatBody) => {
    if (isEdit && flat) {
      updateFlat(
        {
          flatNumber: data.flatNumber,
          floorNumber: data.floorNumber,
          numberOfRooms: data.numberOfRooms,
          numberOfBathrooms: data.numberOfBathrooms,
          kitchen: data.kitchen,
          balcony: data.balcony,
          hallRoom: data.hallRoom,
          status: data.status,
        },
        {
          onSuccess: () => {
            toast.success("Flat updated.");
            onOpenChange(false);
          },
        },
      );
      return;
    }

    createFlat(
      { ...data, towerId },
      {
        onSuccess: () => {
          toast.success("Flat added.");
          onOpenChange(false);
        },
      },
    );
  };

  return (
    <BaseModal
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? "Edit Flat" : "Add Flat"}
      description={
        isEdit
          ? "Update flat specifications and occupancy status."
          : "Add a new flat unit to this tower."
      }
      size="lg"
    >
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
          noValidate
        >
          <InfoGrid columns={3}>
            <FormInput
              name="flatNumber"
              label="Flat number"
              placeholder="e.g. A-402"
              required
            />
            <FormInput
              name="floorNumber"
              label="Floor number"
              type="number"
              inputMode="numeric"
              placeholder="e.g. 4"
            />
            <FormSelect
              name="status"
              label="Status"
              options={FLAT_STATUS_OPTIONS}
              required
            />
          </InfoGrid>

          <InfoGrid columns={3}>
            <FormInput
              name="numberOfRooms"
              label="Bedrooms"
              type="number"
              inputMode="numeric"
              placeholder="e.g. 3"
            />
            <FormInput
              name="numberOfBathrooms"
              label="Bathrooms"
              type="number"
              inputMode="numeric"
              placeholder="e.g. 2"
            />
            <FormInput
              name="kitchen"
              label="Kitchens"
              type="number"
              inputMode="numeric"
              placeholder="e.g. 1"
            />
          </InfoGrid>

          <InfoGrid columns={2}>
            <FormInput
              name="balcony"
              label="Balconies"
              type="number"
              inputMode="numeric"
              placeholder="e.g. 2"
            />
            <FormInput
              name="hallRoom"
              label="Living / hall rooms"
              type="number"
              inputMode="numeric"
              placeholder="e.g. 1"
            />
          </InfoGrid>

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
                  : "Add flat"}
            </Button>
          </div>
        </form>
      </FormProvider>
    </BaseModal>
  );
}
