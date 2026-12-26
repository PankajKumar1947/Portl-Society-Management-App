"use client";

import { useEffect, useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";
import {
  useCreateNotice,
  useGetTowers,
  useUpdateNotice,
} from "@repo/operations";
import {
  createNoticeSchema,
  NOTICE_STATUS_OPTIONS,
  RECIPIENT_OPTIONS,
  type CreateNoticeBody,
  type NoticeData,
} from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import {
  FormInput,
  FormMultiSelect,
  FormSelect,
  FormTextarea,
} from "@/components/form";
import { InfoGrid } from "@/components/info";
import { Button } from "@/components/ui/button";

function getNoticeDefaults(notice?: NoticeData | null): CreateNoticeBody {
  return {
    title: notice?.title ?? "",
    description: notice?.description ?? "",
    recipient: notice?.recipient ?? ["residents"],
    towerIds: notice?.towerIds ?? [],
    attachments: notice?.attachments ?? [],
    status: notice?.status ?? "draft",
  };
}

export function NoticeFormDialog({
  open,
  onOpenChange,
  notice,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  notice?: NoticeData | null;
}) {
  const isEdit = Boolean(notice);
  const { data: towers } = useGetTowers({ enabled: open });
  const { mutate: createNotice, isPending: isCreating } = useCreateNotice();
  const { mutate: updateNotice, isPending: isUpdating } = useUpdateNotice(
    notice?.noticeId ?? "",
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

  const methods = useForm<CreateNoticeBody>({
    resolver: zodResolver(createNoticeSchema) as Resolver<CreateNoticeBody>,
    defaultValues: getNoticeDefaults(notice),
  });

  useEffect(() => {
    if (open) {
      methods.reset(getNoticeDefaults(notice));
    }
  }, [open, notice, methods]);

  const onSubmit = (data: CreateNoticeBody) => {
    const payload: CreateNoticeBody = {
      ...data,
      towerIds: data.towerIds && data.towerIds.length > 0 ? data.towerIds : undefined,
    };

    if (isEdit && notice) {
      updateNotice(payload, {
        onSuccess: () => {
          toast.success("Notice updated.");
          onOpenChange(false);
        },
      });
      return;
    }

    createNotice(payload, {
      onSuccess: () => {
        toast.success(
          payload.status === "published"
            ? "Notice published."
            : "Notice saved as draft.",
        );
        onOpenChange(false);
      },
    });
  };

  return (
    <BaseModal
      open={open}
      onOpenChange={onOpenChange}
      size="lg"
      title={isEdit ? "Edit Notice" : "Create Notice"}
      description={
        isEdit
          ? "Update notice details, audience, or publication status."
          : "Compose an announcement for residents, guards, or specific towers."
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
          <Button
            type="submit"
            form="notice-form-dialog"
            disabled={isPending}
          >
            {isPending
              ? isEdit
                ? "Saving..."
                : "Creating..."
              : isEdit
                ? "Save changes"
                : "Create notice"}
          </Button>
        </>
      }
    >
      <FormProvider {...methods}>
        <form
          id="notice-form-dialog"
          onSubmit={methods.handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <FormInput
            name="title"
            label="Title"
            placeholder="e.g. Scheduled water tank cleaning"
            required
          />

          <FormTextarea
            name="description"
            label="Description"
            placeholder="Write the full announcement details..."
            rows={4}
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
              description="Leave empty to notify all towers."
              options={towerOptions}
              emptyText="No towers configured yet."
            />
          </InfoGrid>

          <FormSelect
            name="status"
            label="Status"
            options={NOTICE_STATUS_OPTIONS}
            required
          />
        </form>
      </FormProvider>
    </BaseModal>
  );
}
