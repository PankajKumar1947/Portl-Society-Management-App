"use client";

import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";
import {
  useGetFlats,
  useGetTowers,
  useOnboardResidentAllotment,
  useOnboardResidentPersonal,
  useUpdateResident,
} from "@repo/operations";
import {
  DOC_TYPE_OPTIONS,
  OWNERSHIP_OPTIONS,
  RESIDENT_TYPE_OPTIONS,
  residentAllotmentSchema,
  residentPersonalSchema,
  type ResidentAllotmentInput,
  type ResidentData,
  type ResidentPersonalInput,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import {
  FormDatePicker,
  FormInput,
  FormSelect,
  FormSwitch,
} from "@/components/form";
import { InfoGrid } from "@/components/info";
import { Button } from "@/components/ui/button";
import { OtpVerificationModal } from "@/components/otp-verification-modal";

const residentFormSchema = residentPersonalSchema.merge(
  residentAllotmentSchema.omit({ userId: true }),
);

type ResidentFormInput = ResidentPersonalInput &
  Omit<ResidentAllotmentInput, "userId">;

type ResidentFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
} & (
  | { mode: "create" }
  | { mode: "edit"; resident: ResidentData }
);

function getFormDefaults(
  resident?: ResidentData,
  includeToday = false,
): ResidentFormInput {
  return {
    firstName: resident?.userDetails?.firstName ?? "",
    lastName: resident?.userDetails?.lastName ?? "",
    mobileNumber: resident?.userDetails?.phoneNumber ?? "",
    email: resident?.userDetails?.email ?? "",
    residentType: resident?.residentType ?? "FAMILY",
    towerId: resident?.towerId ?? "",
    flatId: resident?.flatId ?? "",
    moveInDate:
      resident?.moveInDate ??
      (includeToday ? new Date().toISOString().slice(0, 10) : ""),
    ownershipStatus: resident?.ownershipStatus ?? "OWNER",
    isPrimary: resident?.isPrimary ?? true,
    docType: resident?.docType ?? "NONE",
    documentNumber: resident?.documentNumber ?? "",
  };
}

export function ResidentFormDialog(props: ResidentFormDialogProps) {
  const { open, onOpenChange } = props;
  const resident = props.mode === "edit" ? props.resident : undefined;
  const { data: towers } = useGetTowers({ enabled: open });

  const [otpOpen, setOtpOpen] = useState(false);
  const [pendingUserId, setPendingUserId] = useState<string | null>(null);
  const [verifiedEmail, setVerifiedEmail] = useState("");
  const pendingAllotment = useRef<ResidentAllotmentInput | null>(null);

  const { mutateAsync: onboardPersonal, isPending: isPersonalPending } =
    useOnboardResidentPersonal();
  const { mutateAsync: onboardAllotment, isPending: isAllotmentPending } =
    useOnboardResidentAllotment();
  const { mutate: updateResident, isPending: isUpdating } = useUpdateResident(
    resident?.residentId ?? "",
  );

  const form = useForm<ResidentFormInput>({
    resolver: zodResolver(residentFormSchema) as Resolver<ResidentFormInput>,
    defaultValues: getFormDefaults(resident),
  });

  const selectedTowerId = form.watch("towerId");
  const { data: flats } = useGetFlats(selectedTowerId, {
    enabled: open && Boolean(selectedTowerId),
  });

  useEffect(() => {
    if (open) {
      form.reset(getFormDefaults(resident, true));
    } else {
      setOtpOpen(false);
      setPendingUserId(null);
      setVerifiedEmail("");
      pendingAllotment.current = null;
    }
  }, [open, resident, form]);

  const towerOptions = (towers ?? []).map((tower) => ({
    label: tower.towerName,
    value: tower.towerId,
  }));
  const flatOptions = (flats ?? []).map((flat) => ({
    label: `Flat ${flat.flatNumber}`,
    value: flat.flatId,
  }));

  const handleSubmit = async (values: ResidentFormInput) => {
    if (props.mode === "edit") {
      updateResident(
        { userId: props.resident.userId, ...values },
        {
          onSuccess: () => {
            toast.success("Resident details updated.");
            onOpenChange(false);
          },
        },
      );
      return;
    }

    const { firstName, lastName, mobileNumber, email, ...allotment } = values;
    const res = await onboardPersonal({
      firstName,
      lastName,
      mobileNumber,
      email,
    });
    const userId = res?.data?.userId;
    if (!userId) {
      toast.error("Unable to retrieve registered user ID.");
      return;
    }
    setPendingUserId(userId);
    pendingAllotment.current = { ...allotment, userId };
    setVerifiedEmail(email);
    setOtpOpen(true);
  };

  const handleOtpSuccess = async () => {
    if (!pendingUserId || !pendingAllotment.current) return;
    try {
      const res = await onboardAllotment(pendingAllotment.current);
      const residentId = res?.data?.residentId;
      if (!residentId) {
        toast.error("Unable to retrieve resident profile ID.");
        return;
      }
      toast.success("Resident onboarded successfully.");
      onOpenChange(false);
    } catch {
      toast.error("Unable to complete resident onboarding.");
    }
  };

  const isSubmitting =
    isPersonalPending || isAllotmentPending || isUpdating;

  return (
    <>
      <BaseModal
        open={open}
        onOpenChange={onOpenChange}
        title={props.mode === "edit" ? "Edit Resident Details" : "Add New Resident"}
        description={
          props.mode === "edit"
            ? "Update personal details, flat allotment, ownership, and document info."
            : "Verify the resident's email and assign a flat."
        }
        size="lg"
      >
        <FormProvider {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="flex flex-col gap-4"
            noValidate
          >
            <InfoGrid columns={2}>
              <FormInput
                name="firstName"
                label="First name"
                placeholder="e.g. Sunita"
                required
              />
              <FormInput
                name="lastName"
                label="Last name"
                placeholder="e.g. Sharma"
                required
              />
            </InfoGrid>
            <InfoGrid columns={2}>
              <FormInput
                name="mobileNumber"
                label="Mobile number"
                type="tel"
                inputMode="numeric"
                placeholder="10-digit mobile number"
                required
              />
              <FormInput
                name="email"
                label="Email address"
                type="email"
                placeholder="e.g. sunita@example.com"
                required
              />
            </InfoGrid>

            <InfoGrid columns={2}>
              <FormSelect
                name="towerId"
                label="Tower"
                placeholder="Select tower"
                options={towerOptions}
                required
              />
              <FormSelect
                name="flatId"
                label="Flat"
                placeholder={
                  selectedTowerId ? "Select flat" : "Select a tower first"
                }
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
              <FormDatePicker
                name="moveInDate"
                label="Move-in date"
                required
              />
            </InfoGrid>
            <InfoGrid columns={2}>
              <FormSelect
                name="docType"
                label="Identity document"
                options={DOC_TYPE_OPTIONS}
              />
              <FormInput
                name="documentNumber"
                label="Document number"
                placeholder="Optional ID number"
              />
            </InfoGrid>
            <FormSwitch
              name="isPrimary"
              label="Primary resident"
              description="Mark as the primary contact for this flat."
            />

            <div className="flex items-center justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting
                  ? "Saving..."
                  : props.mode === "edit"
                    ? "Save changes"
                    : "Verify & continue"}
              </Button>
            </div>
          </form>
        </FormProvider>
      </BaseModal>

      <OtpVerificationModal
        open={otpOpen}
        email={verifiedEmail}
        title="Verify Resident Email"
        onSuccess={() => void handleOtpSuccess()}
        onOpenChange={setOtpOpen}
      />
    </>
  );
}
