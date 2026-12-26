"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import { useUpdateGuard } from "@repo/operations";
import {
  dutyFormSchema,
  GATE_OPTIONS,
  GUARD_STATUS_OPTIONS,
  guardIdentificationSchema,
  guardPersonalSchema,
  guardStatusSchema,
  POLICE_OPTIONS,
  SHIFT_OPTIONS,
  type DutyFormValues,
  type GuardData,
  type GuardIdentificationInput,
  type GuardPersonalInput,
  type GuardStatus,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { FormInput, FormSelect } from "@/components/form";
import { InfoGrid } from "@/components/info";
import { Button } from "@/components/ui/button";

export type GuardEditSection = "personal" | "identity" | "duty";

type GuardDutyEditValues = DutyFormValues & { status: GuardStatus };

const dutyEditSchema = dutyFormSchema.extend({
  status: guardStatusSchema,
});

const sectionMeta: Record<
  GuardEditSection,
  { title: string; description: string }
> = {
  personal: {
    title: "Edit Contact Details",
    description: "Update the guard's name, phone number, and email.",
  },
  identity: {
    title: "Edit Identity & Address",
    description: "Update Aadhar number, emergency contact, and home address.",
  },
  duty: {
    title: "Edit Duty & Gate Assignment",
    description:
      "Update assigned gate, shift schedule, status, and police verification.",
  },
};

export function GuardSectionDialog({
  guard,
  section,
  onOpenChange,
}: {
  guard: GuardData;
  section: GuardEditSection | null;
  onOpenChange: (open: boolean) => void;
}) {
  const { mutate: updateGuard, isPending } = useUpdateGuard(guard.guardId);

  const personalForm = useForm<GuardPersonalInput>({
    resolver: zodResolver(guardPersonalSchema),
    defaultValues: {
      firstName: guard.userDetails?.firstName ?? "",
      lastName: guard.userDetails?.lastName ?? "",
      email: guard.userDetails?.email ?? "",
      phoneNumber: guard.userDetails?.phoneNumber ?? "",
    },
  });

  const identityForm = useForm<GuardIdentificationInput>({
    resolver: zodResolver(guardIdentificationSchema),
    defaultValues: {
      aadharNumber: guard.aadharNumber ?? "",
      streetAddress: guard.streetAddress ?? "",
      city: guard.city ?? "",
      state: guard.state ?? "",
      country: guard.country ?? "India",
      zipCode: guard.zipCode ?? "",
      emergencyContact: guard.emergencyContact ?? "",
    },
  });

  const dutyForm = useForm<GuardDutyEditValues>({
    resolver: zodResolver(dutyEditSchema),
    defaultValues: {
      shiftType: guard.shiftType,
      gateNumber: guard.gateNumber,
      agencyName: guard.agencyName ?? "",
      policeVerificationStatus: guard.policeVerificationStatus,
      status: guard.status,
    },
  });

  useEffect(() => {
    if (section === "personal") {
      personalForm.reset({
        firstName: guard.userDetails?.firstName ?? "",
        lastName: guard.userDetails?.lastName ?? "",
        email: guard.userDetails?.email ?? "",
        phoneNumber: guard.userDetails?.phoneNumber ?? "",
      });
    } else if (section === "identity") {
      identityForm.reset({
        aadharNumber: guard.aadharNumber ?? "",
        streetAddress: guard.streetAddress ?? "",
        city: guard.city ?? "",
        state: guard.state ?? "",
        country: guard.country ?? "India",
        zipCode: guard.zipCode ?? "",
        emergencyContact: guard.emergencyContact ?? "",
      });
    } else if (section === "duty") {
      dutyForm.reset({
        shiftType: guard.shiftType,
        gateNumber: guard.gateNumber,
        agencyName: guard.agencyName ?? "",
        policeVerificationStatus: guard.policeVerificationStatus,
        status: guard.status,
      });
    }
  }, [section, guard, personalForm, identityForm, dutyForm]);

  const meta = section ? sectionMeta[section] : sectionMeta.personal;

  const handlePersonalSubmit = (data: GuardPersonalInput) => {
    updateGuard(data, {
      onSuccess: () => {
        toast.success("Contact details updated.");
        onOpenChange(false);
      },
    });
  };

  const handleIdentitySubmit = (data: GuardIdentificationInput) => {
    updateGuard(data, {
      onSuccess: () => {
        toast.success("Identity & address updated.");
        onOpenChange(false);
      },
    });
  };

  const handleDutySubmit = (data: GuardDutyEditValues) => {
    updateGuard(data, {
      onSuccess: () => {
        toast.success("Duty details updated.");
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
                name="phoneNumber"
                label="Phone number"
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

      {section === "identity" ? (
        <FormProvider {...identityForm}>
          <form
            onSubmit={identityForm.handleSubmit(handleIdentitySubmit)}
            className="flex flex-col gap-4"
            noValidate
          >
            <InfoGrid columns={2}>
              <FormInput
                name="aadharNumber"
                label="Aadhar number"
                inputMode="numeric"
                required
              />
              <FormInput
                name="emergencyContact"
                label="Emergency contact"
                type="tel"
                inputMode="numeric"
                required
              />
            </InfoGrid>
            <FormInput name="streetAddress" label="Street address" required />
            <InfoGrid columns={2}>
              <FormInput name="city" label="City" required />
              <FormInput name="state" label="State" required />
            </InfoGrid>
            <InfoGrid columns={2}>
              <FormInput name="country" label="Country" required />
              <FormInput
                name="zipCode"
                label="Pin code"
                inputMode="numeric"
                required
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
                {isPending ? "Saving..." : "Save changes"}
              </Button>
            </div>
          </form>
        </FormProvider>
      ) : null}

      {section === "duty" ? (
        <FormProvider {...dutyForm}>
          <form
            onSubmit={dutyForm.handleSubmit(handleDutySubmit)}
            className="flex flex-col gap-4"
            noValidate
          >
            <InfoGrid columns={2}>
              <FormSelect
                name="gateNumber"
                label="Assigned gate"
                options={GATE_OPTIONS}
                required
              />
              <FormSelect
                name="shiftType"
                label="Shift schedule"
                options={SHIFT_OPTIONS}
                required
              />
            </InfoGrid>
            <InfoGrid columns={2}>
              <FormSelect
                name="status"
                label="Status"
                options={GUARD_STATUS_OPTIONS}
              />
              <FormSelect
                name="policeVerificationStatus"
                label="Police verification"
                options={POLICE_OPTIONS}
                required
              />
            </InfoGrid>
            <FormInput name="agencyName" label="Security agency" />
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
