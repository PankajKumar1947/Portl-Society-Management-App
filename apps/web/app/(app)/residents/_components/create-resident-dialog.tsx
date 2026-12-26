"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckIcon } from "lucide-react";
import { FormProvider, useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";
import {
  useGetFlats,
  useGetTowers,
  useOnboardResidentAllotment,
  useOnboardResidentPersonal,
  useOnboardResidentVehicle,
} from "@repo/operations";
import {
  DOC_TYPE_OPTIONS,
  OWNERSHIP_OPTIONS,
  RESIDENT_TYPE_OPTIONS,
  residentAllotmentSchema,
  residentPersonalSchema,
  residentVehicleSchema,
  type ResidentAllotmentInput,
  type ResidentPersonalInput,
  type ResidentVehicleInput,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { FormInput, FormSelect, FormSwitch } from "@/components/form";
import { InfoGrid } from "@/components/info";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { OtpVerificationModal } from "@/components/otp-verification-modal";
import { ResidentVehicleFields } from "./resident-vehicle-fields";

type OnboardingStep = "personal" | "allotment" | "vehicle";

const steps: { id: OnboardingStep; label: string }[] = [
  { id: "personal", label: "1. Personal Details" },
  { id: "allotment", label: "2. Flat Allotment" },
  { id: "vehicle", label: "3. Vehicles" },
];

export function CreateResidentDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { data: towers } = useGetTowers();

  const [currentStep, setCurrentStep] = useState<OnboardingStep>("personal");
  const [otpOpen, setOtpOpen] = useState(false);
  const [pendingUserId, setPendingUserId] = useState<string | null>(null);
  const [verifiedEmail, setVerifiedEmail] = useState("");
  const [createdResidentId, setCreatedResidentId] = useState<string | null>(
    null,
  );

  const { mutateAsync: onboardPersonal, isPending: isPersonalPending } =
    useOnboardResidentPersonal();
  const { mutateAsync: onboardAllotment, isPending: isAllotmentPending } =
    useOnboardResidentAllotment();
  const { mutateAsync: onboardVehicle, isPending: isVehiclePending } =
    useOnboardResidentVehicle();

  const personalForm = useForm<ResidentPersonalInput>({
    resolver: zodResolver(residentPersonalSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      mobileNumber: "",
      email: "",
    },
  });

  const allotmentForm = useForm<ResidentAllotmentInput>({
    resolver: zodResolver(
      residentAllotmentSchema,
    ) as Resolver<ResidentAllotmentInput>,
    defaultValues: {
      userId: "",
      residentType: "FAMILY",
      towerId: "",
      flatId: "",
      moveInDate: "",
      ownershipStatus: "OWNER",
      isPrimary: true,
      docType: "NONE",
      documentNumber: "",
    },
  });

  const vehicleForm = useForm<ResidentVehicleInput>({
    resolver: zodResolver(
      residentVehicleSchema,
    ) as Resolver<ResidentVehicleInput>,
    defaultValues: {
      vehicles: [],
    },
  });

  const selectedTowerId = allotmentForm.watch("towerId");
  const { data: flats } = useGetFlats(selectedTowerId, {
    enabled: Boolean(selectedTowerId),
  });

  const resetAll = () => {
    setCurrentStep("personal");
    setOtpOpen(false);
    setPendingUserId(null);
    setVerifiedEmail("");
    setCreatedResidentId(null);
    personalForm.reset();
    allotmentForm.reset({
      userId: "",
      residentType: "FAMILY",
      towerId: "",
      flatId: "",
      moveInDate: "",
      ownershipStatus: "OWNER",
      isPrimary: true,
      docType: "NONE",
      documentNumber: "",
    });
    vehicleForm.reset({ vehicles: [] });
  };

  const handleDialogOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      allotmentForm.setValue(
        "moveInDate",
        new Date().toISOString().slice(0, 10),
      );
    } else {
      resetAll();
    }
    onOpenChange(nextOpen);
  };

  const towerOptions = (towers ?? []).map((tower) => ({
    label: tower.towerName,
    value: tower.towerId,
  }));

  const flatOptions = (flats ?? []).map((flat) => ({
    label: `Flat ${flat.flatNumber}`,
    value: flat.flatId,
  }));

  const handlePersonalSubmit = async (values: ResidentPersonalInput) => {
    const res = await onboardPersonal(values);
    const userId = res?.data?.userId;
    if (!userId) {
      toast.error("Unable to retrieve registered user ID.");
      return;
    }
    setPendingUserId(userId);
    setVerifiedEmail(values.email);
    setOtpOpen(true);
  };

  const handleOtpSuccess = () => {
    if (!pendingUserId) return;
    allotmentForm.setValue("userId", pendingUserId);
    setOtpOpen(false);
    setCurrentStep("allotment");
  };

  const handleAllotmentSubmit = async (values: ResidentAllotmentInput) => {
    const res = await onboardAllotment(values);
    const residentId = res?.data?.residentId;
    if (!residentId) {
      toast.error("Unable to retrieve resident profile ID.");
      return;
    }
    setCreatedResidentId(residentId);
    setCurrentStep("vehicle");
  };

  const handleVehicleSubmit = async (values: ResidentVehicleInput) => {
    if (!createdResidentId) return;
    await onboardVehicle({
      residentId: createdResidentId,
      data: values,
    });
    toast.success("Resident onboarded successfully.");
    handleDialogOpenChange(false);
  };

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep);

  return (
    <>
      <BaseModal
        open={open}
        onOpenChange={handleDialogOpenChange}
        title="Add New Resident"
        description="Verify the resident's email, assign a flat, and register vehicles."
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

        {currentStep === "allotment" ? (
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
                <Button type="submit" disabled={isAllotmentPending}>
                  {isAllotmentPending ? "Saving..." : "Save & continue"}
                </Button>
              </div>
            </form>
          </FormProvider>
        ) : null}

        {currentStep === "vehicle" ? (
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
                  onClick={() => {
                    toast.success("Resident onboarded successfully.");
                    handleDialogOpenChange(false);
                  }}
                >
                  Skip & finish
                </Button>
                <Button type="submit" disabled={isVehiclePending}>
                  {isVehiclePending ? "Finishing..." : "Complete onboarding"}
                </Button>
              </div>
            </form>
          </FormProvider>
        ) : null}
      </BaseModal>

      <OtpVerificationModal
        open={otpOpen}
        email={verifiedEmail}
        title="Verify Resident Email"
        onSuccess={handleOtpSuccess}
        onOpenChange={setOtpOpen}
      />
    </>
  );
}
