"use client";

import { LockKeyhole } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { resetPasswordSchema, type ResetPasswordBody } from "@repo/schema";
import { useResetPassword } from "@repo/operations";
import { FormInput, FormOtp } from "@/components/form";
import { AuthSubmit } from "./auth-submit";
import { ResendCode } from "./resend-code";

export function ResetPasswordForm({ email }: { email: string }) {
  const router = useRouter();
  const { mutate: resetPassword, isPending } = useResetPassword();

  const methods = useForm<ResetPasswordBody>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email,
      otp: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (data: ResetPasswordBody) => {
    resetPassword(
      { ...data, email },
      {
        onSuccess: () => {
          toast.success("Your password has been reset. You can now log in.");
          router.replace("/login");
        },
      },
    );
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
        noValidate
      >
        <FormOtp name="otp" disabled={isPending} />

        <ResendCode email={email} />

        <FormInput
          name="password"
          startIcon={<LockKeyhole />}
          label="New password"
          type="password"
          autoComplete="new-password"
          placeholder="Enter your new password"
          required
        />

        <FormInput
          name="confirmPassword"
          startIcon={<LockKeyhole />}
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          placeholder="Confirm your new password"
          required
        />

        <AuthSubmit pending={isPending} pendingLabel="Resetting password...">
          Reset password
        </AuthSubmit>
      </form>
    </FormProvider>
  );
}
