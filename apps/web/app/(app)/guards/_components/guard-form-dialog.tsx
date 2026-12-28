"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";
import {
  useOnboardGuardDuty,
  useOnboardGuardIdentity,
  useOnboardGuardPersonal,
  useUpdateGuard,
} from "@repo/operations";
import {
  GATE_OPTIONS,
  guardFormSchema,
  GUARD_STATUS_OPTIONS,
  POLICE_OPTIONS,
  SHIFT_OPTIONS,
  type GuardData,
  type GuardFormValues,
  type GuardIdentificationInput,
  type GuardPersonalInput,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { FormDatePicker, FormInput, FormSelect } from "@/components/form";
import { InfoGrid } from "@/components/info";
import { Button } from "@/components/ui/button";
import { OtpVerificationModal } from "@/components/otp-verification-modal";

type GuardFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
} & ({ mode: "create" } | { mode: "edit"; guard: GuardData });

type PendingGuardOnboarding = {
  userId: string;
  identity: GuardIdentificationInput;
  duty: {
    shiftType: GuardFormValues["shiftType"];
    gateNumber: string;
    agencyName?: string;
    policeVerificationStatus: GuardFormValues["policeVerificationStatus"];
  };
};

function getFormDefaults(guard?: GuardData): GuardFormValues {
  return {
    firstName: guard?.userDetails?.firstName ?? "",
    lastName: guard?.userDetails?.lastName ?? "",
    phoneNumber: guard?.userDetails?.phoneNumber ?? "",
    email: guard?.userDetails?.email ?? "",
    aadharNumber: guard?.aadharNumber ?? "",
    streetAddress: guard?.streetAddress ?? "",
    city: guard?.city ?? "",
    state: guard?.state ?? "",
    country: guard?.country ?? "India",
    zipCode: guard?.zipCode ?? "",
    emergencyContact: guard?.emergencyContact ?? "",
    shiftType: guard?.shiftType ?? "DAY",
    gateNumber: guard?.gateNumber ?? "Gate 1",
    agencyName: guard?.agencyName ?? "",
    policeVerificationStatus: guard?.policeVerificationStatus ?? "PENDING",
    status: guard?.status ?? "ACTIVE",
    joiningDate: guard?.joiningDate ?? "",
  };
}

export function GuardFormDialog(props: GuardFormDialogProps) {
  const { open, onOpenChange } = props;
  const guard = props.mode === "edit" ? props.guard : undefined;

  const [otpOpen, setOtpOpen] = useState(false);
  const [verifiedEmail, setVerifiedEmail] = useState("");
  const [pendingOnboarding, setPendingOnboarding] =
    useState<PendingGuardOnboarding | null>(null);

  const { mutateAsync: onboardPersonal, isPending: isPersonalPending } =
    useOnboardGuardPersonal();
  const { mutateAsync: onboardIdentity, isPending: isIdentityPending } =
    useOnboardGuardIdentity();
  const { mutateAsync: onboardDuty, isPending: isDutyPending } =
    useOnboardGuardDuty();
  const { mutate: updateGuard, isPending: isUpdating } = useUpdateGuard(
    guard?.guardId ?? "",
  );

  const form = useForm<GuardFormValues>({
    resolver: zodResolver(guardFormSchema) as Resolver<GuardFormValues>,
    defaultValues: getFormDefaults(guard),
  });

  useEffect(() => {
    if (open) {
      form.reset(getFormDefaults(guard));
    }
  }, [open, guard, form]);

  const handleDialogOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setOtpOpen(false);
      setVerifiedEmail("");
      setPendingOnboarding(null);
    }
    onOpenChange(nextOpen);
  };

  const handleSubmit = async (values: GuardFormValues) => {
    if (props.mode === "edit") {
      updateGuard(values, {
        onSuccess: () => {
          toast.success("Guard details updated.");
          onOpenChange(false);
        },
      });
      return;
    }

    const personal: GuardPersonalInput = {
      firstName: values.firstName,
      lastName: values.lastName,
      email: values.email,
      phoneNumber: values.phoneNumber,
    };
    const res = await onboardPersonal(personal);
    if (!res?.userId) {
      toast.error("Unable to retrieve registered user ID.");
      return;
    }

    setPendingOnboarding({
      userId: res.userId,
      identity: {
        aadharNumber: values.aadharNumber,
        streetAddress: values.streetAddress,
        city: values.city,
        state: values.state,
        country: values.country,
        zipCode: values.zipCode,
        emergencyContact: values.emergencyContact,
      },
      duty: {
        shiftType: values.shiftType,
        gateNumber: values.gateNumber,
        agencyName: values.agencyName,
        policeVerificationStatus: values.policeVerificationStatus,
      },
    });
    setVerifiedEmail(values.email);
    setOtpOpen(true);
  };

  const handleOtpSuccess = async () => {
    if (!pendingOnboarding) return;
    try {
      await onboardIdentity({
        userId: pendingOnboarding.userId,
        ...pendingOnboarding.identity,
      });
      await onboardDuty({
        userId: pendingOnboarding.userId,
        ...pendingOnboarding.duty,
      });
      toast.success("Guard registered successfully.");
      handleDialogOpenChange(false);
    } catch {
      toast.error("Unable to complete guard registration.");
    }
  };

  const isSubmitting =
    isPersonalPending || isIdentityPending || isDutyPending || isUpdating;

  return (
    <>
      <BaseModal
        open={open}
        onOpenChange={handleDialogOpenChange}
        title={props.mode === "edit" ? "Edit Guard Details" : "Register Security Guard"}
        description={
          props.mode === "edit"
            ? "Update contact, identity, and duty details for this guard."
            : "Verify the guard's email, record identity details, and assign a gate."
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
                placeholder="e.g. Rajesh"
                required
              />
              <FormInput
                name="lastName"
                label="Last name"
                placeholder="e.g. Kumar"
                required
              />
            </InfoGrid>
            <InfoGrid columns={2}>
              <FormInput
                name="phoneNumber"
                label="Phone number"
                type="tel"
                inputMode="numeric"
                placeholder="10-digit phone number"
                required
              />
              <FormInput
                name="email"
                label="Email address"
                type="email"
                placeholder="e.g. rajesh@example.com"
                required
              />
            </InfoGrid>

            <InfoGrid columns={2}>
              <FormInput
                name="aadharNumber"
                label="Aadhar number"
                inputMode="numeric"
                placeholder="12-digit Aadhar number"
                required
              />
              <FormInput
                name="emergencyContact"
                label="Emergency contact"
                type="tel"
                inputMode="numeric"
                placeholder="10-digit emergency phone"
                required
              />
            </InfoGrid>
            <FormInput
              name="streetAddress"
              label="Street address"
              placeholder="House no., street, locality"
              required
            />
            <InfoGrid columns={2}>
              <FormInput
                name="city"
                label="City"
                placeholder="e.g. Bangalore"
                required
              />
              <FormInput
                name="state"
                label="State"
                placeholder="e.g. Karnataka"
                required
              />
            </InfoGrid>
            <InfoGrid columns={2}>
              <FormInput
                name="country"
                label="Country"
                placeholder="e.g. India"
                required
              />
              <FormInput
                name="zipCode"
                label="Pin code"
                inputMode="numeric"
                placeholder="6-digit pin code"
                required
              />
            </InfoGrid>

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
                name="policeVerificationStatus"
                label="Police verification"
                options={POLICE_OPTIONS}
                required
              />
              <FormInput
                name="agencyName"
                label="Security agency"
                placeholder="Optional agency name"
              />
            </InfoGrid>

            {props.mode === "edit" ? (
              <InfoGrid columns={2}>
                <FormSelect
                  name="status"
                  label="Status"
                  options={GUARD_STATUS_OPTIONS}
                  required
                />
                <FormDatePicker name="joiningDate" label="Joining date" />
              </InfoGrid>
            ) : null}

            <div className="flex items-center justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleDialogOpenChange(false)}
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
        title="Verify Guard Email"
        onSuccess={() => void handleOtpSuccess()}
        onOpenChange={setOtpOpen}
      />
    </>
  );
}
