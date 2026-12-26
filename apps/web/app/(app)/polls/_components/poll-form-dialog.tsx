"use client";

import { useEffect, useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { PlusIcon, Trash2Icon } from "lucide-react";
import {
  FormProvider,
  useFieldArray,
  useForm,
  type Resolver,
} from "react-hook-form";
import { toast } from "sonner";
import {
  useCreatePoll,
  useGetTowers,
  useUpdatePoll,
} from "@repo/operations";
import {
  createPollSchema,
  POLL_STATUS_OPTIONS,
  RECIPIENT_OPTIONS,
  type CreatePollBody,
  type PollData,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import {
  FormDatePicker,
  FormInput,
  FormMultiSelect,
  FormSelect,
  FormTextarea,
} from "@/components/form";
import { InfoGrid } from "@/components/info";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const CHOICE_TYPE_OPTIONS = [
  { label: "Single choice", value: "single" },
  { label: "Multiple choice", value: "multi" },
] as const;

function getPollDefaults(poll?: PollData | null): CreatePollBody {
  const options =
    poll?.options && poll.options.length >= 2
      ? poll.options
          .slice()
          .sort((a, b) => a.displayOrder - b.displayOrder)
          .map((opt, idx) => ({
            label: opt.label,
            displayOrder: opt.displayOrder ?? idx,
          }))
      : [
          { label: "", displayOrder: 0 },
          { label: "", displayOrder: 1 },
        ];

  return {
    question: poll?.question ?? "",
    description: poll?.description ?? "",
    choiceType: poll?.choiceType ?? "single",
    status: poll?.status ?? "draft",
    recipient: poll?.recipient ?? ["residents"],
    towerIds: poll?.towerIds ?? [],
    expiresAt: poll?.expiresAt ?? "",
    options,
  };
}

export function PollFormDialog({
  open,
  onOpenChange,
  poll,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  poll?: PollData | null;
}) {
  const isEdit = Boolean(poll);
  const { data: towers } = useGetTowers({ enabled: open });
  const { mutate: createPoll, isPending: isCreating } = useCreatePoll();
  const { mutate: updatePoll, isPending: isUpdating } = useUpdatePoll(
    poll?.pollId ?? "",
  );
  const isPending = isCreating || isUpdating;

  const towerOptions = useMemo(
    () =>
      (towers ?? []).map((tower) => ({
        label: tower.towerName,
        value: tower.towerId,
      })),
    [towers],
  );

  const methods = useForm<CreatePollBody>({
    resolver: zodResolver(createPollSchema) as Resolver<CreatePollBody>,
    defaultValues: getPollDefaults(poll),
  });

  const { fields, append, remove } = useFieldArray({
    control: methods.control,
    name: "options",
  });

  useEffect(() => {
    if (open) {
      methods.reset(getPollDefaults(poll));
    }
  }, [open, poll, methods]);

  const onSubmit = (data: CreatePollBody) => {
    const payload: CreatePollBody = {
      ...data,
      description: data.description?.trim() ? data.description.trim() : undefined,
      towerIds:
        data.towerIds && data.towerIds.length > 0 ? data.towerIds : undefined,
      options: data.options.map((opt, idx) => ({
        label: opt.label.trim(),
        displayOrder: idx,
      })),
    };

    if (isEdit && poll) {
      updatePoll(payload, {
        onSuccess: () => {
          toast.success("Poll updated.");
          onOpenChange(false);
        },
      });
      return;
    }

    createPoll(payload, {
      onSuccess: () => {
        toast.success(
          payload.status === "published"
            ? "Poll published."
            : "Poll saved as draft.",
        );
        onOpenChange(false);
      },
    });
  };

  const optionsError = methods.formState.errors.options?.message;

  return (
    <BaseModal
      open={open}
      onOpenChange={onOpenChange}
      size="lg"
      title={isEdit ? "Edit Poll" : "Create Poll"}
      description={
        isEdit
          ? "Update poll question, options, audience, or expiry."
          : "Create a poll for residents, guards, or specific towers."
      }
      footer={
        <>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button type="submit" form="poll-form-dialog" disabled={isPending}>
            {isPending
              ? isEdit
                ? "Saving..."
                : "Creating..."
              : isEdit
                ? "Save changes"
                : "Create poll"}
          </Button>
        </>
      }
    >
      <FormProvider {...methods}>
        <form
          id="poll-form-dialog"
          onSubmit={methods.handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <FormInput
            name="question"
            label="Question"
            placeholder="e.g. Which timing works best for the weekend yoga session?"
            required
          />

          <FormTextarea
            name="description"
            label="Description"
            placeholder="Optional context or instructions for voters..."
            rows={3}
          />

          <InfoGrid columns={2}>
            <FormSelect
              name="choiceType"
              label="Choice type"
              options={CHOICE_TYPE_OPTIONS}
              required
            />
            <FormSelect
              name="status"
              label="Status"
              options={
                isEdit
                  ? POLL_STATUS_OPTIONS
                  : POLL_STATUS_OPTIONS.filter((opt) => opt.value !== "closed")
              }
              required
            />
          </InfoGrid>

          <FormDatePicker
            name="expiresAt"
            label="Expires at"
            placeholder="Select closing date & time"
            includeTime
            required
          />

          <InfoGrid columns={2}>
            <FormMultiSelect
              name="recipient"
              label="Recipients"
              options={RECIPIENT_OPTIONS}
              required
            />
            <FormMultiSelect
              name="towerIds"
              label="Target towers"
              description="Leave empty to include all towers."
              options={towerOptions}
              emptyText="No towers configured yet."
            />
          </InfoGrid>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>
                Options <span className="text-destructive">*</span>
              </Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  append({ label: "", displayOrder: fields.length })
                }
              >
                <PlusIcon className="size-3.5" />
                <span>Add option</span>
              </Button>
            </div>

            <div className="space-y-2">
              {fields.map((field, index) => (
                <div key={field.id} className="flex items-end gap-2">
                  <div className="flex-1">
                    <FormInput
                      name={`options.${index}.label`}
                      label={`Option ${index + 1}`}
                      placeholder={`Enter option ${index + 1}`}
                      required
                    />
                  </div>
                  {fields.length > 2 ? (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label={`Remove option ${index + 1}`}
                      onClick={() => remove(index)}
                    >
                      <Trash2Icon className="size-4 text-destructive" />
                    </Button>
                  ) : null}
                </div>
              ))}
            </div>

            {optionsError ? (
              <p className="text-sm font-medium text-destructive">
                {optionsError}
              </p>
            ) : null}
          </div>
        </form>
      </FormProvider>
    </BaseModal>
  );
}
