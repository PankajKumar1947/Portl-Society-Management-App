"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";
import { useCreateHelpdeskTicket } from "@repo/operations";
import {
  CATEGORY_OPTIONS,
  createHelpdeskTicketSchema,
  type CreateHelpdeskTicketBody,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { FormInput, FormSelect, FormTextarea } from "@/components/form";
import { Button } from "@/components/ui/button";

export function CreateTicketDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { mutate: createTicket, isPending } = useCreateHelpdeskTicket();

  const methods = useForm<CreateHelpdeskTicketBody>({
    resolver: zodResolver(
      createHelpdeskTicketSchema,
    ) as Resolver<CreateHelpdeskTicketBody>,
    defaultValues: {
      category: "MAINTENANCE",
      subject: "",
      description: "",
    },
  });

  useEffect(() => {
    if (open) {
      methods.reset({
        category: "MAINTENANCE",
        subject: "",
        description: "",
      });
    }
  }, [open, methods]);

  const onSubmit = (data: CreateHelpdeskTicketBody) => {
    createTicket(
      {
        ...data,
        subject: data.subject.trim(),
        description: data.description.trim(),
      },
      {
        onSuccess: () => {
          toast.success("Helpdesk ticket created.");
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
      title="New Helpdesk Ticket"
      description="Raise a maintenance, plumbing, electrical, security, or housekeeping request."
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
            form="create-helpdesk-ticket-form"
            disabled={isPending}
          >
            {isPending ? "Submitting..." : "Submit ticket"}
          </Button>
        </>
      }
    >
      <FormProvider {...methods}>
        <form
          id="create-helpdesk-ticket-form"
          onSubmit={methods.handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <FormSelect
            name="category"
            label="Category"
            options={CATEGORY_OPTIONS}
            required
          />
          <FormInput
            name="subject"
            label="Subject"
            placeholder="e.g. Corridor light flickering on 3rd floor"
            required
          />
          <FormTextarea
            name="description"
            label="Description"
            placeholder="Describe the issue and exact location..."
            rows={4}
            required
          />
        </form>
      </FormProvider>
    </BaseModal>
  );
}
