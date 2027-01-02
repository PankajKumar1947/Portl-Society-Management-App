"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import { useAddFamilyMember, useUpdateFamilyMember } from "@repo/operations";
import {
  RELATIONSHIP_OPTIONS,
  addFamilyMemberSchema,
  type AddFamilyMemberInput,
  type FamilyMemberData,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { FormInput, FormSelect } from "@/components/form";
import { InfoGrid } from "@/components/info";
import { Button } from "@/components/ui/button";

function getFamilyDefaults(
  member?: FamilyMemberData | null,
): AddFamilyMemberInput {
  return {
    firstName: member?.firstName ?? "",
    lastName: member?.lastName ?? "",
    relationship: member?.relationship ?? "OTHER",
    phoneNumber: member?.phoneNumber ?? "",
    dateOfBirth: member?.dateOfBirth ?? "",
  };
}

export function ResidentFamilyDialog({
  open,
  onOpenChange,
  residentId,
  member,
  onSuccess,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  residentId: string;
  member: FamilyMemberData | null;
  onSuccess: () => void;
}) {
  const isEdit = Boolean(member);
  const { mutate: addMember, isPending: isAdding } = useAddFamilyMember();
  const { mutate: updateMember, isPending: isUpdating } = useUpdateFamilyMember(
    member?.familyMemberId ?? "",
  );
  const isPending = isAdding || isUpdating;

  const methods = useForm<AddFamilyMemberInput>({
    resolver: zodResolver(addFamilyMemberSchema),
    defaultValues: getFamilyDefaults(member),
  });

  useEffect(() => {
    if (open) {
      methods.reset(getFamilyDefaults(member));
    }
  }, [open, member, methods]);

  const onSubmit = (data: AddFamilyMemberInput) => {
    const payload: AddFamilyMemberInput = {
      ...data,
      phoneNumber: data.phoneNumber?.trim() || undefined,
      dateOfBirth: data.dateOfBirth?.trim() || undefined,
    };

    if (member) {
      updateMember(payload, {
        onSuccess: () => {
          toast.success("Family member updated.");
          onSuccess();
          onOpenChange(false);
        },
      });
      return;
    }

    addMember(
      { ...payload, residentId },
      {
        onSuccess: () => {
          toast.success("Family member added.");
          onSuccess();
          onOpenChange(false);
        },
      },
    );
  };

  return (
    <BaseModal
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? "Edit Family Member" : "Add Family Member"}
      description={
        isEdit
          ? "Update family member details."
          : "Add a family member to this resident's flat."
      }
      size="md"
    >
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
          noValidate
        >
          <InfoGrid columns={2}>
            <FormInput
              name="firstName"
              label="First name"
              placeholder="e.g. Rohan"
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
            <FormSelect
              name="relationship"
              label="Relationship"
              options={RELATIONSHIP_OPTIONS}
              required
            />
            <FormInput
              name="phoneNumber"
              label="Phone number"
              placeholder="e.g. 9876543210"
            />
          </InfoGrid>
          <FormInput name="dateOfBirth" label="Date of birth" type="date" />

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending
                ? isEdit
                  ? "Saving..."
                  : "Adding..."
                : isEdit
                  ? "Save changes"
                  : "Add member"}
            </Button>
          </div>
        </form>
      </FormProvider>
    </BaseModal>
  );
}
