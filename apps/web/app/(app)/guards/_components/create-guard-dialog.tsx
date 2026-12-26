"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckIcon } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  useOnboardGuardDuty,
  useOnboardGuardIdentity,
  useOnboardGuardPersonal,
} from "@repo/operations";
import {
  dutyFormSchema,
  GATE_OPTIONS,
  guardIdentificationSchema,
  guardPersonalSchema,
  POLICE_OPTIONS,
  SHIFT_OPTIONS,
  type DutyFormValues,
  type GuardIdentificationInput,
  type GuardPersonalInput,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { FormInput, FormSelect } from "@/components/form";
import { InfoGrid } from "@/components/info";
import { OtpVerificationModal } from "@/components/otp-verification-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type OnboardingStep = "personal" | "identification" | "duty";

const steps: { id: OnboardingStep; label: string }[] = [
  { id: "personal", label: "1. Personal Details" },
  { id: "identification", label: "2. Identity & Address" },
  { id: "duty", label: "3. Duty & Gate" },
];

export function CreateGuardDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [currentStep, setCurrentStep] = useState<OnboardingStep>("personal");
  const [otpOpen, setOtpOpen] = useState(false);
  const [createdUserId, setCreatedUserId] = useState<string | null>(null);
  const [verifiedEmail, setVerifiedEmail] = useState("");

  const { mutateAsync: onboardPersonal, isPending: isPersonalPending } =
    useOnboardGuardPersonal();
  const { mutateAsync: onboardIdentity, isPending: isIdentityPending } =
    useOnboardGuardIdentity();
  const { mutateAsync: onboardDuty, isPending: isDutyPending } =
    useOnboardGuardDuty();

  const personalForm = useForm<GuardPersonalInput>({
    resolver: zodResolver(guardPersonalSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
    },
  });

  const identityForm = useForm<GuardIdentificationInput>({
    resolver: zodResolver(guardIdentificationSchema),
    defaultValues: {
      aadharNumber: "",
      streetAddress: "",
      city: "",
      state: "",
      country: "India",
      zipCode: "",
      emergencyContact: "",
    },
  });

  const dutyForm = useForm<DutyFormValues>({
    resolver: zodResolver(dutyFormSchema),
    defaultValues: {
      shiftType: "DAY",
      gateNumber: "Gate 1",
      agencyName: "",
      policeVerificationStatus: "PENDING",
    },
  });

  const resetAll = () => {
    setCurrentStep("personal");
    setOtpOpen(false);
    setCreatedUserId(null);
    setVerifiedEmail("");
    personalForm.reset();
    identityForm.reset({
      aadharNumber: "",
      streetAddress: "",
      city: "",
      state: "",
      country: "India",
      zipCode: "",
      emergencyContact: "",
    });
    dutyForm.reset({
      shiftType: "DAY",
      gateNumber: "Gate 1",
      agencyName: "",
      policeVerificationStatus: "PENDING",
    });
  };

  const handleDialogOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      resetAll();
    }
    onOpenChange(nextOpen);
  };

  const handlePersonalSubmit = async (values: GuardPersonalInput) => {
    const res = await onboardPersonal(values);
    if (!res?.userId) {
      toast.error("Unable to retrieve registered user ID.");
      return;
    }
    setCreatedUserId(res.userId);
    setVerifiedEmail(values.email);
    setOtpOpen(true);
  };

  const handleOtpSuccess = () => {
    setOtpOpen(false);
    setCurrentStep("identification");
  };

  const handleIdentitySubmit = async (values: GuardIdentificationInput) => {
    if (!createdUserId) return;
    await onboardIdentity({ userId: createdUserId, ...values });
    setCurrentStep("duty");
  };

  const handleDutySubmit = async (values: DutyFormValues) => {
    if (!createdUserId) return;
    await onboardDuty({ userId: createdUserId, ...values });
    toast.success("Guard registered successfully.");
    handleDialogOpenChange(false);
  };

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep);

  return (
    <>
      <BaseModal
        open={open}
        onOpenChange={handleDialogOpenChange}
        title="Register Security Guard"
        description="Verify the guard's email, record identity details, and assign a gate."
        size="lg"
      >
        <div className="flex flex-wrap items-center justify-center gap-2 pb-1">
          {steps.map((step, index) => {
            const isCompleted = index < currentStepIndex;
            const isActive = step.id === currentStep;
            return (
              <Badge
                key={step.id}
                variant={
                  isActive ? "default" : isCompleted ? "secondary" : "outline"
                }
                className="gap-1.5 px-3 py-1 text-sm"
              >
                {isCompleted ? <CheckIcon className="size-3.5" /> : null}
                <span>{step.label}</span>
              </Badge>
            );
          })}
        </div>

        {currentStep === "personal" ? (
          <FormProvider {...personalForm}>
            <form
              onSubmit={personalForm.handleSubmit(handlePersonalSubmit)}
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

              <div className="flex items-center justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleDialogOpenChange(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isPersonalPending}>
                  {isPersonalPending ? "Sending OTP..." : "Verify & continue"}
                </Button>
              </div>
            </form>
          </FormProvider>
        ) : null}

        {currentStep === "identification" ? (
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

              <div className="flex items-center justify-end gap-2 pt-2">
                <Button type="submit" disabled={isIdentityPending}>
                  {isIdentityPending ? "Saving..." : "Save & continue"}
                </Button>
              </div>
            </form>
          </FormProvider>
        ) : null}

        {currentStep === "duty" ? (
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

              <div className="flex items-center justify-end gap-2 pt-2">
                <Button type="submit" disabled={isDutyPending}>
                  {isDutyPending ? "Finishing..." : "Complete registration"}
                </Button>
              </div>
            </form>
          </FormProvider>
        ) : null}
      </BaseModal>

      <OtpVerificationModal
        open={otpOpen}
        email={verifiedEmail}
        title="Verify Guard Email"
        onSuccess={handleOtpSuccess}
        onOpenChange={setOtpOpen}
      />
    </>
  );
}
