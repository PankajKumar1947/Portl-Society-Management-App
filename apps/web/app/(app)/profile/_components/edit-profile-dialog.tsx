"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";
import { useUpdateUser } from "@repo/operations";
import {
  updateUserSchema,
  type UpdateUserBody,
  type User,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { FormDatePicker, FormInput, FormSelect } from "@/components/form";
import { InfoGrid } from "@/components/info";
import { Button } from "@/components/ui/button";

const GENDER_OPTIONS = [
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
  { label: "Other", value: "other" },
  { label: "Prefer not to say", value: "prefer_not_to_say" },
] as const;

function getDefaults(user: User): UpdateUserBody {
  return {
    firstName: user.firstName ?? "",
    lastName: user.lastName ?? "",
    phoneNumber: user.phoneNumber ?? "",
    alternatePhone: user.alternatePhone ?? "",
    dob: user.dob ?? "",
    gender: user.gender ?? "",
  };
}

export function EditProfileDialog({
  user,
  open,
  onOpenChange,
}: {
  user: User;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { mutate: updateUser, isPending } = useUpdateUser(user.userId);

  const methods = useForm<UpdateUserBody>({
    resolver: zodResolver(updateUserSchema) as Resolver<UpdateUserBody>,
    defaultValues: getDefaults(user),
  });

  useEffect(() => {
    if (open) {
      methods.reset(getDefaults(user));
    }
  }, [open, user, methods]);

  const onSubmit = (data: UpdateUserBody) => {
    updateUser(
      {
        firstName: data.firstName?.trim(),
        lastName: data.lastName?.trim(),
        phoneNumber: data.phoneNumber?.trim(),
        alternatePhone: data.alternatePhone?.trim() || undefined,
        dob: data.dob?.trim() || undefined,
        gender: data.gender?.trim() || undefined,
      },
      {
        onSuccess: () => {
          toast.success("Profile updated.");
          onOpenChange(false);
        },
      },
    );
  };

  return (
    <BaseModal
      open={open}
      onOpenChange={onOpenChange}
      size="md"
      title="Edit Profile"
      description="Update your name, contact numbers, and personal details."
      footer={
        <>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form="edit-profile-form"
            disabled={isPending}
          >
            {isPending ? "Saving..." : "Save changes"}
          </Button>
        </>
      }
    >
      <FormProvider {...methods}>
        <form
          id="edit-profile-form"
          onSubmit={methods.handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <InfoGrid columns={2}>
            <FormInput name="firstName" label="First name" required />
            <FormInput name="lastName" label="Last name" required />
          </InfoGrid>

          <InfoGrid columns={2}>
            <FormInput name="phoneNumber" label="Phone number" required />
            <FormInput name="alternatePhone" label="Alternate phone" />
          </InfoGrid>

          <InfoGrid columns={2}>
            <FormSelect
              name="gender"
              label="Gender"
              placeholder="Select gender"
              options={GENDER_OPTIONS}
            />
            <FormDatePicker name="dob" label="Date of birth" />
          </InfoGrid>
        </form>
      </FormProvider>
    </BaseModal>
  );
}
