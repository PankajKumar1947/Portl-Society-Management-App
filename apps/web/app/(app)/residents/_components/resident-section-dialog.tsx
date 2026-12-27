"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";
import {
  useGetFlats,
  useGetTowers,
  useUpdateResident,
} from "@repo/operations";
import {
  DOC_TYPE_OPTIONS,
  OWNERSHIP_OPTIONS,
  RESIDENT_TYPE_OPTIONS,
  residentAllotmentSchema,
  residentPersonalSchema,
  residentVehicleSchema,
  type ResidentAllotmentInput,
  type ResidentData,
  type ResidentPersonalInput,
  type ResidentVehicleInput,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { FormInput, FormSelect, FormSwitch } from "@/components/form";
import { InfoGrid } from "@/components/info";
import { Button } from "@/components/ui/button";
import { ResidentVehicleFields } from "./resident-vehicle-fields";

export type ResidentEditSection =
  | "details"
  | "personal"
  | "allotment"
  | "vehicles";

type ResidentDetailsInput = ResidentPersonalInput & ResidentAllotmentInput;

const residentDetailsSchema = residentPersonalSchema.merge(
  residentAllotmentSchema,
);

const sectionMeta: Record<
  ResidentEditSection,
  { title: string; description: string }
> = {
  details: {
    title: "Edit Resident Details",
    description:
      "Update personal details, flat allotment, ownership, and document info.",
  },
  personal: {
    title: "Edit Personal Details",
    description: "Update the resident's name, mobile number, and email.",
  },
  allotment: {
    title: "Edit Allotment & Identity",
    description: "Update tower, flat, ownership status, and document info.",
  },
  vehicles: {
    title: "Edit Vehicles",
    description: "Add, update, or remove registered resident vehicles.",
  },
};

export function ResidentSectionDialog({
  resident,
  section,
  onOpenChange,
}: {
  resident: ResidentData;
  section: ResidentEditSection | null;
  onOpenChange: (open: boolean) => void;
}) {
  const { mutate: updateResident, isPending } = useUpdateResident(
    resident.residentId,
  );
  const { data: towers } = useGetTowers();

  const detailsForm = useForm<ResidentDetailsInput>({
    resolver: zodResolver(
      residentDetailsSchema,
    ) as Resolver<ResidentDetailsInput>,
    defaultValues: {
      firstName: resident.userDetails?.firstName ?? "",
      lastName: resident.userDetails?.lastName ?? "",
      mobileNumber: resident.userDetails?.phoneNumber ?? "",
      email: resident.userDetails?.email ?? "",
      userId: resident.userId,
      residentType: resident.residentType,
      towerId: resident.towerId,
      flatId: resident.flatId,
      moveInDate: resident.moveInDate,
      ownershipStatus: resident.ownershipStatus,
      isPrimary: resident.isPrimary,
      docType: resident.docType,
      documentNumber: resident.documentNumber ?? "",
    },
  });

  const personalForm = useForm<ResidentPersonalInput>({
    resolver: zodResolver(residentPersonalSchema),
    defaultValues: {
      firstName: resident.userDetails?.firstName ?? "",
      lastName: resident.userDetails?.lastName ?? "",
      mobileNumber: resident.userDetails?.phoneNumber ?? "",
      email: resident.userDetails?.email ?? "",
    },
  });

  const allotmentForm = useForm<ResidentAllotmentInput>({
    resolver: zodResolver(
      residentAllotmentSchema,
    ) as Resolver<ResidentAllotmentInput>,
    defaultValues: {
      userId: resident.userId,
      residentType: resident.residentType,
      towerId: resident.towerId,
      flatId: resident.flatId,
      moveInDate: resident.moveInDate,
      ownershipStatus: resident.ownershipStatus,
      isPrimary: resident.isPrimary,
      docType: resident.docType,
      documentNumber: resident.documentNumber ?? "",
    },
  });

  const vehicleForm = useForm<ResidentVehicleInput>({
    resolver: zodResolver(
      residentVehicleSchema,
    ) as Resolver<ResidentVehicleInput>,
    defaultValues: {
      vehicles: resident.vehicles ?? [],
    },
  });

  const selectedTowerId =
    section === "details"
      ? detailsForm.watch("towerId")
      : allotmentForm.watch("towerId");
  const { data: flats } = useGetFlats(selectedTowerId, {
    enabled: Boolean(selectedTowerId),
  });

  useEffect(() => {
    if (section === "details") {
      detailsForm.reset({
        firstName: resident.userDetails?.firstName ?? "",
        lastName: resident.userDetails?.lastName ?? "",
        mobileNumber: resident.userDetails?.phoneNumber ?? "",
        email: resident.userDetails?.email ?? "",
        userId: resident.userId,
        residentType: resident.residentType,
        towerId: resident.towerId,
        flatId: resident.flatId,
        moveInDate: resident.moveInDate,
        ownershipStatus: resident.ownershipStatus,
        isPrimary: resident.isPrimary,
        docType: resident.docType,
        documentNumber: resident.documentNumber ?? "",
      });
    } else if (section === "personal") {
      personalForm.reset({
        firstName: resident.userDetails?.firstName ?? "",
        lastName: resident.userDetails?.lastName ?? "",
        mobileNumber: resident.userDetails?.phoneNumber ?? "",
        email: resident.userDetails?.email ?? "",
      });
    } else if (section === "allotment") {
      allotmentForm.reset({
        userId: resident.userId,
        residentType: resident.residentType,
        towerId: resident.towerId,
        flatId: resident.flatId,
        moveInDate: resident.moveInDate,
        ownershipStatus: resident.ownershipStatus,
        isPrimary: resident.isPrimary,
        docType: resident.docType,
        documentNumber: resident.documentNumber ?? "",
      });
    } else if (section === "vehicles") {
      vehicleForm.reset({
        vehicles: resident.vehicles ?? [],
      });
    }
  }, [section, resident, detailsForm, personalForm, allotmentForm, vehicleForm]);

  const meta = section ? sectionMeta[section] : sectionMeta.personal;

  const towerOptions = (towers ?? []).map((tower) => ({
    label: tower.towerName,
    value: tower.towerId,
  }));
  const flatOptions = (flats ?? []).map((flat) => ({
    label: `Flat ${flat.flatNumber}`,
    value: flat.flatId,
  }));

  const handleDetailsSubmit = (data: ResidentDetailsInput) => {
    updateResident(data, {
      onSuccess: () => {
        toast.success("Resident details updated.");
        onOpenChange(false);
      },
    });
  };

  const handlePersonalSubmit = (data: ResidentPersonalInput) => {
    updateResident(
      { userId: resident.userId, ...data },
      {
        onSuccess: () => {
          toast.success("Personal details updated.");
          onOpenChange(false);
        },
      },
    );
  };

  const handleAllotmentSubmit = (data: ResidentAllotmentInput) => {
    updateResident(data, {
      onSuccess: () => {
        toast.success("Allotment details updated.");
        onOpenChange(false);
      },
    });
  };

  const handleVehicleSubmit = (data: ResidentVehicleInput) => {
    updateResident(data, {
      onSuccess: () => {
        toast.success("Vehicles updated.");
        onOpenChange(false);
      },
    });
  };

  return (
    <BaseModal
      open={section !== null}
      onOpenChange={onOpenChange}
      title={meta.title}
      description={meta.description}
      size="lg"
    >
      {section === "details" ? (
        <FormProvider {...detailsForm}>
          <form
            onSubmit={detailsForm.handleSubmit(handleDetailsSubmit)}
            className="flex flex-col gap-4"
            noValidate
          >
            <InfoGrid columns={2}>
              <FormInput name="firstName" label="First name" required />
              <FormInput name="lastName" label="Last name" required />
            </InfoGrid>
            <InfoGrid columns={2}>
              <FormInput
                name="mobileNumber"
                label="Mobile number"
                type="tel"
                inputMode="numeric"
                required
              />
              <FormInput name="email" label="Email address" type="email" required />
            </InfoGrid>
            <InfoGrid columns={2}>
              <FormSelect
                name="towerId"
                label="Tower"
                options={towerOptions}
                required
              />
              <FormSelect
                name="flatId"
                label="Flat"
                options={flatOptions}
                disabled={!selectedTowerId}
                required
              />
            </InfoGrid>
            <InfoGrid columns={3}>
              <FormSelect
                name="residentType"
                label="Resident type"
                options={RESIDENT_TYPE_OPTIONS}
                required
              />
              <FormSelect
                name="ownershipStatus"
                label="Ownership status"
                options={OWNERSHIP_OPTIONS}
                required
              />
              <FormInput
                name="moveInDate"
                label="Move-in date"
                type="date"
                required
              />
            </InfoGrid>
            <InfoGrid columns={2}>
              <FormSelect
                name="docType"
                label="Identity document"
                options={DOC_TYPE_OPTIONS}
              />
              <FormInput name="documentNumber" label="Document number" />
            </InfoGrid>
            <FormSwitch name="isPrimary" label="Primary resident" />
            <div className="flex items-center justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? "Saving..." : "Save changes"}
              </Button>
            </div>
          </form>
        </FormProvider>
      ) : null}

      {section === "personal" ? (
        <FormProvider {...personalForm}>
          <form
            onSubmit={personalForm.handleSubmit(handlePersonalSubmit)}
            className="flex flex-col gap-4"
            noValidate
          >
            <InfoGrid columns={2}>
              <FormInput name="firstName" label="First name" required />
              <FormInput name="lastName" label="Last name" required />
            </InfoGrid>
            <InfoGrid columns={2}>
              <FormInput
                name="mobileNumber"
                label="Mobile number"
                type="tel"
                inputMode="numeric"
                required
              />
              <FormInput name="email" label="Email address" type="email" required />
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
                {isPending ? "Saving..." : "Save changes"}
              </Button>
            </div>
          </form>
        </FormProvider>
      ) : null}

      {section === "allotment" ? (
        <FormProvider {...allotmentForm}>
          <form
            onSubmit={allotmentForm.handleSubmit(handleAllotmentSubmit)}
            className="flex flex-col gap-4"
            noValidate
          >
            <InfoGrid columns={2}>
              <FormSelect
                name="towerId"
                label="Tower"
                options={towerOptions}
                required
              />
              <FormSelect
                name="flatId"
                label="Flat"
                options={flatOptions}
                disabled={!selectedTowerId}
                required
              />
            </InfoGrid>
            <InfoGrid columns={3}>
              <FormSelect
                name="residentType"
                label="Resident type"
                options={RESIDENT_TYPE_OPTIONS}
                required
              />
              <FormSelect
                name="ownershipStatus"
                label="Ownership status"
                options={OWNERSHIP_OPTIONS}
                required
              />
              <FormInput
                name="moveInDate"
                label="Move-in date"
                type="date"
                required
              />
            </InfoGrid>
            <InfoGrid columns={2}>
              <FormSelect
                name="docType"
                label="Identity document"
                options={DOC_TYPE_OPTIONS}
              />
              <FormInput name="documentNumber" label="Document number" />
            </InfoGrid>
            <FormSwitch name="isPrimary" label="Primary resident" />
            <div className="flex items-center justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? "Saving..." : "Save changes"}
              </Button>
            </div>
          </form>
        </FormProvider>
      ) : null}

      {section === "vehicles" ? (
        <FormProvider {...vehicleForm}>
          <form
            onSubmit={vehicleForm.handleSubmit(handleVehicleSubmit)}
            className="flex flex-col gap-4"
            noValidate
          >
            <ResidentVehicleFields />
            <div className="flex items-center justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? "Saving..." : "Save changes"}
              </Button>
            </div>
          </form>
        </FormProvider>
      ) : null}
    </BaseModal>
  );
}
