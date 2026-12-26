"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";
import { useCreateAmenity, useUpdateAmenity } from "@repo/operations";
import {
  AMENITY_CATEGORIES,
  AMENITY_STATUSES,
  AMENITY_TYPES,
  createAmenitySchema,
  type AmenityData,
  type CreateAmenityBody,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import {
  FormInput,
  FormSelect,
  FormSwitch,
  FormTextarea,
} from "@/components/form";
import { InfoGrid } from "@/components/info";
import { Button } from "@/components/ui/button";

const CATEGORY_OPTIONS = AMENITY_CATEGORIES.map((c) => ({
  label: c.replace(/_/g, " "),
  value: c,
}));

const TYPE_OPTIONS = AMENITY_TYPES.map((t) => ({
  label: t,
  value: t,
}));

const STATUS_OPTIONS = AMENITY_STATUSES.map((s) => ({
  label: s.replace(/_/g, " "),
  value: s,
}));

function getDefaultOpenHours() {
  return Array.from({ length: 7 }, (_, i) => ({
    dayOfWeek: i,
    openTime: "08:00",
    closeTime: "22:00",
    isClosed: false,
  }));
}

function getAmenityDefaults(amenity?: AmenityData | null): CreateAmenityBody {
  return {
    name: amenity?.name ?? "",
    description: amenity?.description ?? "",
    category: amenity?.category ?? "CLUBHOUSE",
    type: amenity?.type ?? "INDOOR",
    towerIds: amenity?.towerIds ?? [],
    floorNumber: amenity?.floorNumber ?? "",
    location: amenity?.location ?? "",
    thumbnail: amenity?.thumbnail ?? "",
    gallery: amenity?.gallery ?? [],
    capacity: amenity?.capacity ?? 50,
    bookingRequired: amenity?.bookingRequired ?? false,
    bookingDuration: amenity?.bookingDuration ?? 60,
    bookingFee: amenity?.bookingFee ?? 0,
    openHours:
      amenity?.openHours && amenity.openHours.length > 0
        ? amenity.openHours
        : getDefaultOpenHours(),
    status: amenity?.status ?? "ACTIVE",
    rules: amenity?.rules ?? "",
  };
}

export function AmenityFormDialog({
  open,
  onOpenChange,
  amenity,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  amenity?: AmenityData | null;
}) {
  const isEdit = Boolean(amenity);
  const { mutate: createAmenity, isPending: isCreating } = useCreateAmenity();
  const { mutate: updateAmenity, isPending: isUpdating } = useUpdateAmenity(
    amenity?.amenityId ?? "",
  );
  const isPending = isCreating || isUpdating;

  const methods = useForm<CreateAmenityBody>({
    resolver: zodResolver(createAmenitySchema) as Resolver<CreateAmenityBody>,
    defaultValues: getAmenityDefaults(amenity),
  });

  const bookingRequired = methods.watch("bookingRequired");

  useEffect(() => {
    if (open) {
      methods.reset(getAmenityDefaults(amenity));
    }
  }, [open, amenity, methods]);

  const onSubmit = (data: CreateAmenityBody) => {
    if (isEdit && amenity) {
      updateAmenity(data, {
        onSuccess: () => {
          toast.success("Amenity updated.");
          onOpenChange(false);
        },
      });
      return;
    }

    createAmenity(data, {
      onSuccess: () => {
        toast.success("Amenity created.");
        onOpenChange(false);
      },
    });
  };

  return (
    <BaseModal
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? "Edit Amenity" : "Add Amenity"}
      description={
        isEdit
          ? "Update amenity details, capacity, and booking rules."
          : "Add a new shared facility or bookable space to your society."
      }
      size="lg"
    >
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
          noValidate
        >
          <FormInput
            name="name"
            label="Amenity name"
            placeholder="e.g. Clubhouse Party Hall"
            required
          />
          <InfoGrid columns={3}>
            <FormSelect
              name="category"
              label="Category"
              options={CATEGORY_OPTIONS}
              required
            />
            <FormSelect
              name="type"
              label="Type"
              options={TYPE_OPTIONS}
              required
            />
            <FormSelect
              name="status"
              label="Status"
              options={STATUS_OPTIONS}
              required
            />
          </InfoGrid>
          <InfoGrid columns={3}>
            <FormInput
              name="capacity"
              label="Capacity"
              type="number"
              inputMode="numeric"
              placeholder="e.g. 50"
            />
            <FormInput
              name="floorNumber"
              label="Floor"
              placeholder="e.g. Ground Floor"
            />
            <FormInput
              name="location"
              label="Location"
              placeholder="e.g. Central Block"
            />
          </InfoGrid>

          <FormSwitch
            name="bookingRequired"
            label="Booking required"
            description="Require residents to reserve a time slot before using this amenity."
          />

          {bookingRequired ? (
            <InfoGrid columns={2}>
              <FormInput
                name="bookingDuration"
                label="Slot duration (minutes)"
                type="number"
                inputMode="numeric"
                placeholder="e.g. 60"
              />
              <FormInput
                name="bookingFee"
                label="Booking fee (₹)"
                type="number"
                inputMode="numeric"
                placeholder="0 for free"
              />
            </InfoGrid>
          ) : null}

          <FormTextarea
            name="description"
            label="Description"
            placeholder="Describe the facility and available equipment..."
          />
          <FormTextarea
            name="rules"
            label="Rules & guidelines"
            placeholder="Add any usage rules or dress code..."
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
                  : "Creating..."
                : isEdit
                  ? "Save changes"
                  : "Create amenity"}
            </Button>
          </div>
        </form>
      </FormProvider>
    </BaseModal>
  );
}
