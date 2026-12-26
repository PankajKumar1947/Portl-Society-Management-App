"use client";

import { useEffect, useState } from "react";
import { FormProvider, useForm, type FieldErrors, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  createSocietySchema,
  ESTABLISHED_YEAR_OPTIONS,
  SOCIETY_TYPE_OPTIONS,
  type CreateSocietyBody,
} from "@repo/schema";
import { useCreateSociety } from "@repo/operations";
import { FormInput, FormSelect } from "@/components/form";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/providers/auth-provider";
import { getHomeHrefForRole } from "@/lib/acl";
import { OnboardingShell, type OnboardingStep } from "./onboarding-shell";

const establishedYearOptions = ESTABLISHED_YEAR_OPTIONS.map((option) => ({
  label: option.label,
  value: String(option.value),
}));

const steps: readonly (OnboardingStep & {
  fields: readonly (keyof CreateSocietyBody)[];
})[] = [
  {
    title: "Society basics",
    description: "Name your community and choose its type.",
    fields: ["societyName", "societyType", "establishedYear", "website"],
  },
  {
    title: "Contact details",
    description: "Add the primary contact and support channels.",
    fields: [
      "primaryContactName",
      "primaryContactNumber",
      "primaryContactEmail",
      "supportMail",
      "supportCall",
    ],
  },
  {
    title: "Location",
    description: "Tell us where your society is located.",
    fields: [
      "addressLine",
      "city",
      "state",
      "country",
      "pincode",
      "geoLocation",
    ],
  },
  {
    title: "Review",
    description: "Check the details before completing setup.",
    fields: [],
  },
];

export function SocietySetupForm() {
  const router = useRouter();
  const { user, markSocietyCreated } = useAuth();
  const { mutate: createSociety, isPending } = useCreateSociety();
  const [currentStep, setCurrentStep] = useState(0);

  const methods = useForm<CreateSocietyBody>({
    resolver: zodResolver(createSocietySchema) as Resolver<CreateSocietyBody>,
    defaultValues: {
      societyName: "",
      societyType: "APARTMENT",
      primaryContactName: "",
      primaryContactNumber: "",
      primaryContactEmail: "",
      establishedYear: ESTABLISHED_YEAR_OPTIONS[0]?.value ?? 2026,
      addressLine: "",
      city: "",
      state: "",
      country: "India",
      pincode: "",
      geoLocation: "",
      supportMail: "",
      supportCall: "",
      website: "",
      logo: "",
      coverImage: "",
      status: "open",
    },
  });

  useEffect(() => {
    if (!methods.getFieldState("establishedYear").isDirty) {
      methods.setValue("establishedYear", new Date().getFullYear());
    }
  }, [methods]);

  const onSubmit = (data: CreateSocietyBody) => {
    createSociety(data, {
      onSuccess: (res) => {
        toast.success("Setup completed", {
          description: `Your society "${res.society.societyName}" has been set up. Joining code: ${res.society.societyCode}`,
        });
        markSocietyCreated();
        router.replace(getHomeHrefForRole(user?.role));
      },
    });
  };

  const onInvalid = (errors: FieldErrors<CreateSocietyBody>) => {
    const firstError = Object.keys(errors)[0];
    const stepIndex = steps.findIndex((step) =>
      (step.fields as readonly string[]).includes(firstError),
    );
    if (stepIndex >= 0) setCurrentStep(stepIndex);
  };

  const handleNext = async () => {
    const valid = await methods.trigger([...steps[currentStep].fields]);
    if (valid) setCurrentStep((step) => step + 1);
  };

  const values = methods.watch();
  const summary = [
    { label: "Society name", value: values.societyName },
    {
      label: "Society type",
      value:
        SOCIETY_TYPE_OPTIONS.find((option) => option.value === values.societyType)
          ?.label ?? values.societyType,
    },
    {
      label: "Established year",
      value: values.establishedYear ? String(values.establishedYear) : "",
    },
    { label: "Primary contact", value: values.primaryContactName },
    { label: "Contact phone", value: values.primaryContactNumber },
    { label: "Contact email", value: values.primaryContactEmail },
    { label: "Address", value: values.addressLine },
    { label: "City", value: values.city },
    { label: "State", value: values.state },
    { label: "Country", value: values.country },
    { label: "Pincode", value: values.pincode },
    { label: "Geo-location", value: values.geoLocation },
    { label: "Support email", value: values.supportMail },
    { label: "Support phone", value: values.supportCall },
    { label: "Website", value: values.website },
  ].filter((entry) => Boolean(entry.value));

  return (
    <FormProvider {...methods}>
      <OnboardingShell
        title="Set up society"
        steps={steps}
        currentStep={currentStep}
        onStepSelect={setCurrentStep}
      >
        <form
          onSubmit={(event) => event.preventDefault()}
          className="flex flex-col gap-5"
          noValidate
        >
          {currentStep === 0 ? (
            <div className="flex flex-col gap-4">
              <FormInput
                name="societyName"
                label="Society name"
                placeholder="e.g. Green Meadows Apartment"
                required
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <FormSelect
                  name="societyType"
                  label="Society type"
                  options={SOCIETY_TYPE_OPTIONS}
                  required
                />
                <FormSelect
                  name="establishedYear"
                  label="Established year"
                  options={establishedYearOptions}
                  placeholder="Select established year"
                  formatValue={(value) => (value ? String(value) : "")}
                  parseValue={(value) => Number(value)}
                />
              </div>
              <FormInput
                name="website"
                label="Society website"
                type="url"
                placeholder="e.g. https://greenmeadows.com"
              />
            </div>
          ) : null}

          {currentStep === 1 ? (
            <div className="flex flex-col gap-4">
              <FormInput
                name="primaryContactName"
                label="Primary contact name"
                placeholder="e.g. John Doe (Society President)"
                required
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <FormInput
                  name="primaryContactNumber"
                  label="Primary contact number"
                  type="tel"
                  inputMode="numeric"
                  placeholder="Enter 10-digit number"
                  required
                />
                <FormInput
                  name="primaryContactEmail"
                  label="Primary contact email"
                  type="email"
                  placeholder="e.g. society@domain.com"
                  required
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormInput
                  name="supportMail"
                  label="Support email address"
                  type="email"
                  placeholder="e.g. support@meadows.com"
                />
                <FormInput
                  name="supportCall"
                  label="Support phone number"
                  type="tel"
                  placeholder="e.g. +91 98765 43210"
                />
              </div>
            </div>
          ) : null}

          {currentStep === 2 ? (
            <div className="flex flex-col gap-4">
              <FormInput
                name="addressLine"
                label="Address line"
                placeholder="Street address, building, suite"
                required
              />
              <div className="grid gap-4 sm:grid-cols-2">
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
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormInput
                  name="country"
                  label="Country"
                  placeholder="e.g. India"
                  required
                />
                <FormInput
                  name="pincode"
                  label="Pincode"
                  placeholder="e.g. 560001"
                  required
                />
              </div>
              <FormInput
                name="geoLocation"
                label="Geo-location coordinates"
                placeholder="e.g. 12.9716, 77.5946"
              />
            </div>
          ) : null}

          {currentStep === 3 ? (
            <dl className="grid gap-3 sm:grid-cols-2">
              {summary.map((entry) => (
                <div
                  key={entry.label}
                  className="flex flex-col gap-1 rounded-lg border border-border bg-muted/40 p-3"
                >
                  <dt className="text-sm text-muted-foreground">
                    {entry.label}
                  </dt>
                  <dd className="text-sm font-medium text-ink break-words">
                    {entry.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          <div className="flex items-center justify-between gap-4 border-t border-border pt-5">
            <Button
              type="button"
              variant="outline"
              disabled={currentStep === 0}
              onClick={() => setCurrentStep((step) => step - 1)}
            >
              Back
            </Button>
            {currentStep < steps.length - 1 ? (
              <Button
                key="continue"
                type="button"
                onClick={() => void handleNext()}
              >
                Continue
              </Button>
            ) : (
              <Button
                key="submit"
                type="button"
                disabled={isPending}
                onClick={() => void methods.handleSubmit(onSubmit, onInvalid)()}
              >
                {isPending ? "Setting up..." : "Complete setup"}
              </Button>
            )}
          </div>
        </form>
      </OnboardingShell>
    </FormProvider>
  );
}
