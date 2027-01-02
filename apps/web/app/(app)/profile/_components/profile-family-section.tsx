"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { PencilIcon, PlusIcon, Trash2Icon, UsersIcon } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  useAddFamilyMember,
  useDeleteFamilyMember,
  useGetFamilyMembers,
  useUpdateFamilyMember,
} from "@repo/operations";
import {
  RELATIONSHIP_OPTIONS,
  addFamilyMemberSchema,
  type AddFamilyMemberInput,
  type FamilyMemberData,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { ConfirmModal } from "@/components/confirm-modal";
import { FormInput, FormSelect } from "@/components/form";
import { InfoGrid, InfoSection } from "@/components/info";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const RELATIONSHIP_LABELS: Record<string, string> = Object.fromEntries(
  RELATIONSHIP_OPTIONS.map((opt) => [opt.value, opt.label]),
);

function getDefaults(member?: FamilyMemberData | null): AddFamilyMemberInput {
  return {
    firstName: member?.firstName ?? "",
    lastName: member?.lastName ?? "",
    relationship: member?.relationship ?? "OTHER",
    phoneNumber: member?.phoneNumber ?? "",
    dateOfBirth: member?.dateOfBirth ?? "",
  };
}

function FamilyMemberDialog({
  open,
  onOpenChange,
  member,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  member: FamilyMemberData | null;
}) {
  const isEdit = Boolean(member);
  const { mutate: addMember, isPending: isAdding } = useAddFamilyMember();
  const { mutate: updateMember, isPending: isUpdating } = useUpdateFamilyMember(
    member?.familyMemberId ?? "",
  );
  const isPending = isAdding || isUpdating;

  const methods = useForm<AddFamilyMemberInput>({
    resolver: zodResolver(addFamilyMemberSchema),
    defaultValues: getDefaults(member),
  });

  useEffect(() => {
    if (open) {
      methods.reset(getDefaults(member));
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
          onOpenChange(false);
        },
      });
      return;
    }

    addMember(payload, {
      onSuccess: () => {
        toast.success("Family member added.");
        onOpenChange(false);
      },
    });
  };

  return (
    <BaseModal
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? "Edit Family Member" : "Add Family Member"}
      description={
        isEdit
          ? "Update your family member's details."
          : "Add a family member to your flat."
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
          <FormInput
            name="dateOfBirth"
            label="Date of birth"
            type="date"
          />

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

export function ProfileFamilySection() {
  const { data: members = [], isLoading } = useGetFamilyMembers();
  const { mutate: deleteMember, isPending: isDeleting } =
    useDeleteFamilyMember();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<FamilyMemberData | null>(null);
  const [deletingMember, setDeletingMember] = useState<FamilyMemberData | null>(
    null,
  );

  const handleOpenAdd = () => {
    setEditingMember(null);
    setDialogOpen(true);
  };

  const handleOpenEdit = (member: FamilyMemberData) => {
    setEditingMember(member);
    setDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!deletingMember) return;
    deleteMember(deletingMember.familyMemberId, {
      onSuccess: () => {
        toast.success("Family member removed.");
        setDeletingMember(null);
      },
    });
  };

  return (
    <>
      <InfoSection
        icon={<UsersIcon />}
        title="Family Members"
        description="Manage family members linked to your flat."
        actions={
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleOpenAdd}
          >
            <PlusIcon className="size-4" />
            <span>Add member</span>
          </Button>
        }
      >
        {isLoading ? (
          <p className="text-sm text-muted-foreground">
            Loading family members...
          </p>
        ) : members.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No family members added yet.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {members.map((member) => (
              <div
                key={member.familyMemberId}
                className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm"
              >
                <div className="flex flex-col gap-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-foreground">
                      {member.firstName} {member.lastName}
                    </span>
                    <Badge variant="outline">
                      {RELATIONSHIP_LABELS[member.relationship] ??
                        member.relationship}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    {member.phoneNumber ? (
                      <span>{member.phoneNumber}</span>
                    ) : null}
                    {member.passCode ? (
                      <span>Pass: {member.passCode}</span>
                    ) : null}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => handleOpenEdit(member)}
                    aria-label={`Edit ${member.firstName}`}
                  >
                    <PencilIcon className="size-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => setDeletingMember(member)}
                    aria-label={`Remove ${member.firstName}`}
                  >
                    <Trash2Icon className="size-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </InfoSection>

      <FamilyMemberDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        member={editingMember}
      />

      <ConfirmModal
        open={Boolean(deletingMember)}
        onOpenChange={(open) => {
          if (!open) setDeletingMember(null);
        }}
        title="Remove family member"
        description={
          deletingMember
            ? `Remove ${deletingMember.firstName} ${deletingMember.lastName} from your family list?`
            : ""
        }
        confirmLabel="Remove"
        variant="destructive"
        isPending={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}
