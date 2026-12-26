"use client";

import { FormProvider, useForm, type Resolver } from "react-hook-form";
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
import { useAuth } from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { getHomeHrefForRole } from "@/lib/acl";

const establishedYearOptions = ESTABLISHED_YEAR_OPTIONS.map((option) => ({
  label: option.label,
  value: String(option.value),
}));

export function SocietySetupForm() {
  const router = useRouter();
  const { user, markSocietyCreated } = useAuth();
  const { mutate: createSociety, isPending } = useCreateSociety();

  const methods = useForm<CreateSocietyBody>({
    resolver: zodResolver(createSocietySchema) as Resolver<CreateSocietyBody>,
    defaultValues: {
      societyName: "",
      societyType: "APARTMENT",
      primaryContactName: "",
      primaryContactNumber: "",
      primaryContactEmail: "",
      establishedYear: new Date().getFullYear(),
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

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
        noValidate
      >
        <FormInput
          name="societyName"
          label="Society name"
          placeholder="e.g. Green Meadows Apartment"
          required
        />

        <FormSelect
          name="societyType"
          label="Society type"
          options={SOCIETY_TYPE_OPTIONS}
          required
        />

        <FormInput
          name="primaryContactName"
          label="Primary contact name"
          placeholder="e.g. John Doe (Society President)"
          required
        />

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

        <FormSelect
          name="establishedYear"
          label="Established year"
          options={establishedYearOptions}
          placeholder="Select established year"
          formatValue={(value) => (value ? String(value) : "")}
          parseValue={(value) => Number(value)}
        />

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

        <FormInput
          name="website"
          label="Society website"
          type="url"
          placeholder="e.g. https://greenmeadows.com"
        />

        <FormInput
          name="logo"
          label="Logo image URL"
          placeholder="Logo image URL or local asset path"
        />

        <FormInput
          name="coverImage"
          label="Cover image URL"
          placeholder="Cover background image URL"
        />

        <Button type="submit" size="lg" disabled={isPending} className="w-full">
          {isPending ? "Setting up..." : "Complete setup"}
        </Button>
      </form>
    </FormProvider>
  );
}
