"use client";

import { Controller, useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  createSocietySchema,
  ESTABLISHED_YEAR_OPTIONS,
  SOCIETY_TYPE_OPTIONS,
  type CreateSocietyBody,
  type SocietyType,
} from "@repo/schema";
import { useCreateSociety } from "@repo/operations";
import { FormField } from "./form-field";
import { useAuth } from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getHomeHrefForRole } from "@/lib/acl";

const establishedYearOptions = ESTABLISHED_YEAR_OPTIONS.map((option) => ({
  label: option.label,
  value: String(option.value),
}));

export function SocietySetupForm() {
  const router = useRouter();
  const { user, markSocietyCreated } = useAuth();
  const { mutate: createSociety, isPending } = useCreateSociety();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateSocietyBody>({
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
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <FormField
        id="society-name"
        label="Society name"
        error={errors.societyName?.message}
      >
        <Input
          id="society-name"
          placeholder="e.g. Green Meadows Apartment"
          aria-invalid={errors.societyName ? true : undefined}
          {...register("societyName")}
        />
      </FormField>

      <FormField
        id="society-type"
        label="Society type"
        error={errors.societyType?.message}
      >
        <Controller
          control={control}
          name="societyType"
          render={({ field }) => (
            <Select<string>
              value={field.value}
              onValueChange={(value) => {
                if (value !== null) field.onChange(value as SocietyType);
              }}
            >
              <SelectTrigger
                id="society-type"
                className="w-full"
                aria-invalid={errors.societyType ? true : undefined}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SOCIETY_TYPE_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </FormField>

      <FormField
        id="primary-contact-name"
        label="Primary contact name"
        error={errors.primaryContactName?.message}
      >
        <Input
          id="primary-contact-name"
          placeholder="e.g. John Doe (Society President)"
          aria-invalid={errors.primaryContactName ? true : undefined}
          {...register("primaryContactName")}
        />
      </FormField>

      <FormField
        id="primary-contact-number"
        label="Primary contact number"
        error={errors.primaryContactNumber?.message}
      >
        <Input
          id="primary-contact-number"
          type="tel"
          inputMode="numeric"
          placeholder="Enter 10-digit number"
          aria-invalid={errors.primaryContactNumber ? true : undefined}
          {...register("primaryContactNumber")}
        />
      </FormField>

      <FormField
        id="primary-contact-email"
        label="Primary contact email"
        error={errors.primaryContactEmail?.message}
      >
        <Input
          id="primary-contact-email"
          type="email"
          placeholder="e.g. society@domain.com"
          aria-invalid={errors.primaryContactEmail ? true : undefined}
          {...register("primaryContactEmail")}
        />
      </FormField>

      <FormField
        id="established-year"
        label="Established year"
        error={errors.establishedYear?.message}
      >
        <Controller
          control={control}
          name="establishedYear"
          render={({ field }) => (
            <Select<string>
              value={field.value ? String(field.value) : ""}
              onValueChange={(value) => {
                if (value !== null) field.onChange(Number(value));
              }}
            >
              <SelectTrigger
                id="established-year"
                className="w-full"
                aria-invalid={errors.establishedYear ? true : undefined}
              >
                <SelectValue placeholder="Established year" />
              </SelectTrigger>
              <SelectContent>
                {establishedYearOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </FormField>

      <FormField
        id="address-line"
        label="Address line"
        error={errors.addressLine?.message}
      >
        <Input
          id="address-line"
          placeholder="Street address, building, suite"
          aria-invalid={errors.addressLine ? true : undefined}
          {...register("addressLine")}
        />
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="city" label="City" error={errors.city?.message}>
          <Input
            id="city"
            placeholder="e.g. Bangalore"
            aria-invalid={errors.city ? true : undefined}
            {...register("city")}
          />
        </FormField>

        <FormField id="state" label="State" error={errors.state?.message}>
          <Input
            id="state"
            placeholder="e.g. Karnataka"
            aria-invalid={errors.state ? true : undefined}
            {...register("state")}
          />
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          id="country"
          label="Country"
          error={errors.country?.message}
        >
          <Input
            id="country"
            placeholder="e.g. India"
            aria-invalid={errors.country ? true : undefined}
            {...register("country")}
          />
        </FormField>

        <FormField
          id="pincode"
          label="Pincode"
          error={errors.pincode?.message}
        >
          <Input
            id="pincode"
            placeholder="e.g. 560001"
            aria-invalid={errors.pincode ? true : undefined}
            {...register("pincode")}
          />
        </FormField>
      </div>

      <FormField
        id="geo-location"
        label="Geo-location coordinates"
        error={errors.geoLocation?.message}
      >
        <Input
          id="geo-location"
          placeholder="e.g. 12.9716, 77.5946"
          {...register("geoLocation")}
        />
      </FormField>

      <FormField
        id="support-mail"
        label="Support email address"
        error={errors.supportMail?.message}
      >
        <Input
          id="support-mail"
          type="email"
          placeholder="e.g. support@meadows.com"
          aria-invalid={errors.supportMail ? true : undefined}
          {...register("supportMail")}
        />
      </FormField>

      <FormField
        id="support-call"
        label="Support phone number"
        error={errors.supportCall?.message}
      >
        <Input
          id="support-call"
          type="tel"
          placeholder="e.g. +91 98765 43210"
          {...register("supportCall")}
        />
      </FormField>

      <FormField
        id="website"
        label="Society website"
        error={errors.website?.message}
      >
        <Input
          id="website"
          type="url"
          placeholder="e.g. https://greenmeadows.com"
          aria-invalid={errors.website ? true : undefined}
          {...register("website")}
        />
      </FormField>

      <FormField id="logo" label="Logo image URL" error={errors.logo?.message}>
        <Input
          id="logo"
          placeholder="Logo image URL or local asset path"
          {...register("logo")}
        />
      </FormField>

      <FormField
        id="cover-image"
        label="Cover image URL"
        error={errors.coverImage?.message}
      >
        <Input
          id="cover-image"
          placeholder="Cover background image URL"
          {...register("coverImage")}
        />
      </FormField>

      <Button type="submit" size="lg" disabled={isPending} className="w-full">
        {isPending
          ? "Setting up..."
          : "Complete setup"}
      </Button>
    </form>
  );
}
