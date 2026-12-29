"use client";

import { Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  forgotPasswordRequestSchema,
  type ForgotPasswordRequestBody,
} from "@repo/schema";
import { useForgotPassword } from "@repo/operations";
import { FormInput } from "@/components/form";
import { AuthSubmit } from "./auth-submit";

export function ForgotPasswordForm() {
  const router = useRouter();
  const { mutate: forgotPassword, isPending } = useForgotPassword();

  const methods = useForm<ForgotPasswordRequestBody>({
    resolver: zodResolver(forgotPasswordRequestSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = (data: ForgotPasswordRequestBody) => {
    forgotPassword(data, {
      onSuccess: () => {
        router.push(`/reset-password?email=${encodeURIComponent(data.email)}`);
      },
    });
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
        noValidate
      >
        <FormInput
          name="email"
          startIcon={<Mail />}
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
        />

        <AuthSubmit pending={isPending} pendingLabel="Sending code...">
          Send reset code
        </AuthSubmit>
      </form>
    </FormProvider>
  );
}
