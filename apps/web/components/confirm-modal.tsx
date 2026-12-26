"use client";

import { AlertCircleIcon, Trash2Icon } from "lucide-react";
import { BaseModal } from "@/components/base-modal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ConfirmModal({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "destructive",
  isPending = false,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "default" | "destructive";
  isPending?: boolean;
  onConfirm: () => void;
}) {
  const isDestructive = variant === "destructive";

  return (
    <BaseModal
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      size="sm"
      icon={
        <div
          className={cn(
            "flex size-14 items-center justify-center rounded-full",
            isDestructive
              ? "bg-destructive/10 text-destructive"
              : "bg-accent text-ink",
          )}
        >
          {isDestructive ? (
            <Trash2Icon className="size-7" />
          ) : (
            <AlertCircleIcon className="size-7" />
          )}
        </div>
      }
      footer={
        <>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isPending}
          >
            {cancelLabel}
          </Button>
          <Button
            type="button"
            variant={variant}
            onClick={onConfirm}
            disabled={isPending}
          >
            {confirmLabel}
          </Button>
        </>
      }
    />
  );
}
