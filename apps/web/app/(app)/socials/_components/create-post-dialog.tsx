"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";
import { useCreateSocialsPost } from "@repo/operations";
import { createPostSchema, type CreatePostInput } from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { FormTextarea } from "@/components/form";
import { Button } from "@/components/ui/button";

export function CreatePostDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { mutate: createPost, isPending } = useCreateSocialsPost();

  const methods = useForm<CreatePostInput>({
    resolver: zodResolver(createPostSchema) as Resolver<CreatePostInput>,
    defaultValues: {
      content: "",
      images: [],
    },
  });

  useEffect(() => {
    if (open) {
      methods.reset({ content: "", images: [] });
    }
  }, [open, methods]);

  const onSubmit = (data: CreatePostInput) => {
    createPost(
      {
        content: data.content.trim(),
        images: data.images ?? [],
      },
      {
        onSuccess: () => {
          toast.success("Post published to community feed.");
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
      title="Create Post"
      description="Share an update, question, or announcement with your society."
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
            form="create-social-post-form"
            disabled={isPending}
          >
            {isPending ? "Posting..." : "Post"}
          </Button>
        </>
      }
    >
      <FormProvider {...methods}>
        <form
          id="create-social-post-form"
          onSubmit={methods.handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <FormTextarea
            name="content"
            label="What's on your mind?"
            placeholder="Share a society update, event reminder, or question..."
            rows={5}
            required
          />
        </form>
      </FormProvider>
    </BaseModal>
  );
}
