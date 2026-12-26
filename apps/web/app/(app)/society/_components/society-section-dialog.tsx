"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";
import { useUpdateSociety } from "@repo/operations";
import {
  ESTABLISHED_YEAR_OPTIONS,
  SOCIETY_STATUS_OPTIONS,
  SOCIETY_TYPE_OPTIONS,
  updateSocietySchema,
  type Society,
  type UpdateSocietyBody,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { FormInput, FormSelect } from "@/components/form";
import { InfoGrid } from "@/components/info";
import { Button } from "@/components/ui/button";

export type SocietyEditSection = "basics" | "contact" | "location";

const establishedYearOptions = ESTABLISHED_YEAR_OPTIONS.map((option) => ({
  label: option.label,
  value: String(option.value),
}));

const sectionMeta: Record<
  SocietyEditSection,
  { title: string; description: string }
> = {
  basics: {
    title: "Edit Society Basics",
    description: "Update your society name, category, status, and website.",
  },
  contact: {
    title: "Edit Contact & Support",
    description: "Update primary contact and resident support channels.",
  },
  location: {
    title: "Edit Location",
    description: "Update physical address and geo-location details.",
  },
};

function getInitialValues(society: Society): UpdateSocietyBody {
  return {
    societyName: society.societyName,
    societyType: society.societyType,
    primaryContactName: society.primaryContactName,
    primaryContactNumber: society.primaryContactNumber,
    primaryContactEmail: society.primaryContactEmail,
    establishedYear: society.establishedYear,
    addressLine: society.addressLine,
    city: society.city,
    state: society.state,
    country: society.country,
    pincode: society.pincode,
    geoLocation: society.geoLocation ?? "",
    supportMail: society.supportMail ?? "",
    supportCall: society.supportCall ?? "",
    website: society.website ?? "",
    logo: society.logo ?? "",
    coverImage: society.coverImage ?? "",
    status: society.status,
  };
}

export function SocietySectionDialog({
  society,
  section,
  onOpenChange,
}: {
  society: Society;
  section: SocietyEditSection | null;
  onOpenChange: (open: boolean) => void;
}) {
  const { mutate: updateSociety, isPending } = useUpdateSociety(
    society.societyId,
  );

  const methods = useForm<UpdateSocietyBody>({
    resolver: zodResolver(updateSocietySchema) as Resolver<UpdateSocietyBody>,
    defaultValues: getInitialValues(society),
  });

  useEffect(() => {
    if (section) {
      methods.reset(getInitialValues(society));
    }
  }, [section, society, methods]);

  const meta = section ? sectionMeta[section] : sectionMeta.basics;

  const onSubmit = (data: UpdateSocietyBody) => {
    updateSociety(data, {
      onSuccess: () => {
        toast.success("Society details updated.");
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
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
          noValidate
        >
          {section === "basics" ? (
            <>
              <FormInput
                name="societyName"
                label="Society name"
                placeholder="e.g. Green Meadows Apartment"
                required
              />
              <InfoGrid columns={3}>
                <FormSelect
                  name="societyType"
                  label="Society type"
                  placeholder="Select society type"
                  options={SOCIETY_TYPE_OPTIONS}
                  required
                />
                <FormSelect
                  name="status"
                  label="Status"
                  placeholder="Select status"
                  options={SOCIETY_STATUS_OPTIONS}
                />
                <FormSelect
                  name="establishedYear"
                  label="Established year"
                  placeholder="Select established year"
                  options={establishedYearOptions}
                  formatValue={(value) => (value ? String(value) : "")}
                  parseValue={(value) => Number(value)}
                />
              </InfoGrid>
              <FormInput
                name="website"
                label="Society website"
                type="url"
                placeholder="e.g. https://greenmeadows.com"
              />
            </>
          ) : null}

          {section === "contact" ? (
            <>
              <FormInput
                name="primaryContactName"
                label="Primary contact name"
                placeholder="e.g. John Doe"
                required
              />
              <InfoGrid columns={2}>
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
              </InfoGrid>
              <InfoGrid columns={2}>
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
              </InfoGrid>
            </>
          ) : null}

          {section === "location" ? (
            <>
              <FormInput
                name="addressLine"
                label="Address line"
                placeholder="Street address, building, suite"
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
              <InfoGrid columns={3}>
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
                <FormInput
                  name="geoLocation"
                  label="Geo-location"
                  placeholder="e.g. 12.9716, 77.5946"
                />
              </InfoGrid>
            </>
          ) : null}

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
    </BaseModal>
  );
}
