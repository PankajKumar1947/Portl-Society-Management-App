"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";
import { useCreateComplaint } from "@repo/operations";
import {
  createComplaintSchema,
  type CreateComplaintBody,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { FormInput, FormSelect, FormTextarea } from "@/components/form";
import { InfoGrid } from "@/components/info";
import { Button } from "@/components/ui/button";
import {
  COMPLAINT_CATEGORY_OPTIONS,
  COMPLAINT_PRIORITY_OPTIONS,
} from "./complaints-columns";

export function CreateComplaintDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { mutate: createComplaint, isPending } = useCreateComplaint();

  const methods = useForm<CreateComplaintBody>({
    resolver: zodResolver(
      createComplaintSchema,
    ) as Resolver<CreateComplaintBody>,
    defaultValues: {
      category: "OTHER",
      priority: "medium",
      subject: "",
      description: "",
      unitNumber: "",
    },
  });

  useEffect(() => {
    if (open) {
      methods.reset({
        category: "OTHER",
        priority: "medium",
        subject: "",
        description: "",
        unitNumber: "",
      });
    }
  }, [open, methods]);

  const onSubmit = (data: CreateComplaintBody) => {
    createComplaint(
      {
        ...data,
        subject: data.subject.trim(),
        description: data.description.trim(),
        unitNumber: data.unitNumber?.trim() || undefined,
      },
      {
        onSuccess: () => {
          toast.success("Complaint submitted.");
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
      title="New Complaint"
      description="Log a resident complaint with category, priority, and details."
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
            form="create-complaint-form"
            disabled={isPending}
          >
            {isPending ? "Submitting..." : "Submit complaint"}
          </Button>
        </>
      }
    >
      <FormProvider {...methods}>
        <form
          id="create-complaint-form"
          onSubmit={methods.handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <InfoGrid columns={2}>
            <FormSelect
              name="category"
              label="Category"
              options={COMPLAINT_CATEGORY_OPTIONS}
              required
            />
            <FormSelect
              name="priority"
              label="Priority"
              options={COMPLAINT_PRIORITY_OPTIONS}
              required
            />
          </InfoGrid>
          <FormInput
            name="subject"
            label="Subject"
            placeholder="e.g. Late night loud music in Block B"
            required
          />
          <FormInput
            name="unitNumber"
            label="Unit / Flat number"
            placeholder="e.g. B-402 (optional)"
          />
          <FormTextarea
            name="description"
            label="Description"
            placeholder="Provide details about the complaint..."
            rows={4}
            required
          />
        </form>
      </FormProvider>
    </BaseModal>
  );
}
