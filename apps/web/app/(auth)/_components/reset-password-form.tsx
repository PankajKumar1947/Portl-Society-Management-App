"use client";

import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { resetPasswordSchema, type ResetPasswordBody } from "@repo/schema";
import { useResetPassword } from "@repo/operations";
import { FormInput, FormOtp } from "@/components/form";
import { Button } from "@/components/ui/button";
import { ResendCode } from "./resend-code";

export function ResetPasswordForm() {
  const router = useRouter();
  const email = useSearchParams().get("email");
  const { mutate: resetPassword, isPending } = useResetPassword();

  const methods = useForm<ResetPasswordBody>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email: email ?? "",
      otp: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (data: ResetPasswordBody) => {
    resetPassword(
      { ...data, email: email ?? data.email },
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
          label="New password"
          type="password"
          autoComplete="new-password"
          placeholder="Enter your new password"
          required
        />

        <FormInput
          name="confirmPassword"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          placeholder="Confirm your new password"
          required
        />

        <Button type="submit" size="lg" disabled={isPending} className="w-full">
          {isPending ? "Resetting password..." : "Reset password"}
        </Button>
      </form>
    </FormProvider>
  );
}
